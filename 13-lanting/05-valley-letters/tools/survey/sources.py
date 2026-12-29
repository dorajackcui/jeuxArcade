"""Acquire only the Swiss open-data layers used in the local scene.

The browser never calls this. Inputs are pinned by survey edition.
Large TLM layers are read by member, in bounded HTTP ranges, CRC checked
and streamed to disk. Use a persistent cache separate from the project.
Geodata ©swisstopo. See docs/sources.md
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import re
import struct
import time
import zipfile
import zlib
import requests

DATA = 'https://data.geo.admin.ch/ch.swisstopo.'
TLM = DATA+'swisstlm3d/swisstlm3d_2026-02/swisstlm3d_2026-02_2056_5728.shp.zip'
REGIO = DATA+'swisstlmregio/swisstlmregio_2026/swisstlmregio_2026_2056.shp.zip'
LAYERS = {
    'region': ['LandCover','Lake'],
    'places': ['VERKEHRSAREAL','NUTZUNGSAREAL'],
    'lines': ['EISENBAHN','UEBRIGE_BAHN','HALTESTELLE'],
    'water': ['FLIESSGEWAESSER'],
    'roads': ['STRASSE'],
}
TILES = [(x,z) for z in range(1155,1163) for x in range(2632,2640)]
CORE = [(x,z) for z in range(1156,1162) for x in range(2633,2638)]
BUILDINGS = ['1228-42','1228-44','1229-31','1229-33','1248-22','1249-11']
def url(product,edition,tile,end):
    label=f'{product}_{edition}_{tile}'
    return f'{DATA}{product}/{label}/{label}_{end}'

def urls(group):
    if group=='terrain':
        # Tile coverage in LV95 is [2632,2640] × [1155,1163] km.
        for x,z in TILES:
            yield f'dem-{x}-{z}.tif', url('swissalti3d',2025,f'{x}-{z}','2_2056_5728.tif')
    if group=='canopy':
        for x,z in CORE:
            yield f'dsm-{x}-{z}.tif', url('swisssurface3d-raster',2022,f'{x}-{z}','0.5_2056_5728.tif')
    if group=='buildings':
        for tile in BUILDINGS:
            yield f'city-{tile}.zip',url('swissbuildings3d_3_0',2021,tile,'2056_5728.citygml.zip')
    if group=='alps':
        for east in [7,8]:
            key=f'Copernicus_DSM_COG_10_N46_00_E00{east}_00_DEM'
            yield 'glo-'+str(east)+'.tif',f'https://copernicus-dem-30m.s3.amazonaws.com/{key}/{key}.tif'
    if group=='anchors':
        for tile in ['2634-1160','2635-1160','2636-1160','2635-1159','2634-1159',
                     '2635-1158','2635-1157','2634-1157','2636-1159','2636-1161',
                     '2635-1161','2634-1156','2635-1156']:
            yield f'photo-{tile}.tif',url('swissimage-dop10',2024,tile,'0.1_2056.tif')
    if group=='reference':
        for x,z in CORE:
            yield f'ortho-{x}-{z}.tif',url('swissimage-dop10',2024,f'{x}-{z}','2_2056.tif')

def get(url,byte_range=None):
    headers={'User-Agent':'ValleyLetters-SceneTools/1.0'}
    if byte_range:headers['Range']='bytes='+byte_range
    for i in range(4):
        try:
            with requests.get(url,headers=headers,stream=True,timeout=(20,100)) as r:
                if r.status_code in (429,503):
                    time.sleep(max(2**(i+1),int(r.headers.get('Retry-After','10'))))
                    continue
                r.raise_for_status()
                partial=r.headers.get('Content-Range','')
                if byte_range and (r.status_code!=206 or not partial.startswith('bytes ')):
                    raise ValueError('The source does not support range requests')
                if byte_range and not byte_range.startswith('-') and partial.split('/')[0]!='bytes '+byte_range:
                    raise ValueError(f'Unexpected response range {partial}')
                return r.content,partial
        except requests.RequestException as e:
            if i==3 or (e.response is not None and e.response.status_code==404):raise
            time.sleep(1+2**i)
    raise RuntimeError(url)

def fetch(f_and_url):
    f,link=f_and_url
    if f.exists():return
    body,_=get(link)
    if body[:2] not in (b'PK',b'II',b'MM'):
        raise ValueError(f'{link} did not return geodata')
    tmp=f.with_suffix(f.suffix+'.part')
    tmp.write_bytes(body)
    tmp.replace(f)
    print(f.name,len(body),flush=True)

def tlm(cache,groups,name='swisstlm',remote=TLM):
    tail=cache/(name+'.tail')
    meta=cache/(name+'.bytes')
    if not tail.exists() or not meta.exists():
        data,extent=get(remote,'-65536')
        origin=int(extent.split(' ')[1].split('-')[0])
        tail.write_bytes(data)
        meta.write_text(str(origin))
    origin=int(meta.read_text())
    wanted=set(t for group in groups for t in LAYERS.get(group,[]))
    with zipfile.ZipFile(tail) as directory:
        for item in directory.infolist():
            base=item.filename.split('TLM_')[-1].split('swissTLMRegio_')[-1]
            if Path(base).stem not in wanted or Path(base).suffix not in ['.shp','.shx','.prj','.dbf','.cpg']:continue
            out=cache/base
            if out.exists() and out.stat().st_size==item.file_size:continue
            print('reading',base,item.compress_size,'bytes compressed',flush=True)
            start=origin+item.header_offset
            compressor=zlib.decompressobj(-15) if item.compress_type==8 else None
            tmp=out.with_suffix(out.suffix+'.part')
            with tmp.open('wb') as f:
                step=16*1024**2
                pos=start
                end=start+30+len(item.filename.encode())+item.compress_size
                crc=0
                while pos<end:
                    stop=min(pos+step,end)
                    chunk,_=get(remote,f'{pos}-{stop-1}')
                    if pos==start:
                        assert chunk[:4]==b'PK\x03\x04'
                        n,x=struct.unpack_from('<HH',chunk,26)
                        chunk=chunk[30+n+x:]
                        end=start+30+n+x+item.compress_size
                    part=compressor.decompress(chunk) if compressor else chunk
                    crc=zlib.crc32(part,crc)
                    f.write(part)
                    pos=stop
            if tmp.stat().st_size!=item.file_size or crc!=item.CRC:raise ValueError(f'Incomplete shapefile {out}')
            tmp.replace(out)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache',type=Path,required=True)
    parser.add_argument('groups',nargs='+',choices=['terrain','buildings','canopy','alps','reference','anchors',*LAYERS])
    args=parser.parse_args()
    cache=args.cache
    cache.mkdir(exist_ok=True,parents=True)
    if 'region' in args.groups:tlm(cache,['region'],'regio',REGIO)
    main_layers=(set(args.groups)&set(LAYERS))-{'region'}
    if main_layers:tlm(cache,main_layers)
    with ThreadPoolExecutor(max_workers=3) as pool:
        jobs=[(cache/file,link) for group in args.groups for file,link in urls(group)]
        list(pool.map(fetch,jobs))
if __name__=='__main__':main()
