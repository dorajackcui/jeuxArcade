const esbuild=require("esbuild")
esbuild.buildSync({entryPoints:["src/main.mjs"],outfile:"dist/play.js",bundle:true,minify:true,format:'iife',target:'es2020',legalComments:'inline'})
