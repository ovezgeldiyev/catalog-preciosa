import {join, parse} from 'path';
import liveReload from 'vite-plugin-live-reload';
import {glob} from 'glob';
import mkcert from 'vite-plugin-mkcert';

export const entryPoints = (entries) => {
    return Object.fromEntries(glob.sync(join(__dirname, entries)).map(entry => {
        const {name} = parse(entry);
        return [name, entry];
    }));
};

export default {
    root: './backend',
    base: '',
    publicDir: 'static',
    server: {
        https: true,
        port: 5173
    },
    css: {
        devSourcemap: true
    },
    build: {
        outDir: '../../public/ADMIN',
        emptyOutDir: false,
        sourcemap: false,
        manifest: true,
        rollupOptions: {
            input: entryPoints('backend/*.js'),
            external: ['jquery'],
            output: {
                globals: {
                    jquery: '$'
                },
                entryFileNames: 'js/[name].js',
                chunkFileNames: 'js/[name].js',
                assetFileNames: 'css/[name].[ext]'
            }
        }
    },

    plugins: [
        mkcert(),
        liveReload([
            '../../app/templates/**/*.tpl',
            '../../app/(tags|cubes)/**/*.(tpl|php|scss|css|js)',
            './**/*',
        ])
    ], define: {
        global: {},
    }
};