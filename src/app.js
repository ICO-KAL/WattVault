import express from 'express';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { connectToMongo } from './backend/DataBase/mongo.js';
import userRouter from './backend/routers/user.js';
import adminRouter from './backend/routers/admin.js';

const app = express();
const projectRoot = fileURLToPath(new URL('../', import.meta.url));

app.use(express.json());

app.get('/api/status', (req, res) => {
    res.json({ status: 'ok' });
});

// aca abajo colocar api de la base de datos
app.use('/api/users', userRouter);
app.use('/api/admin', adminRouter);

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Ruta de API no encontrada' });
});

async function startServer() {
    const config = dotenv.config({
        path: fileURLToPath(new URL('../.env', import.meta.url)),
        override: true,
        quiet: true,
    });
    if (config.error) throw config.error;
    await connectToMongo();

    const port = config.parsed.PORT;
    if (!port || !/^[0-9]+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
        throw new Error('Define un PORT válido entre 1 y 65535 en el archivo .env');
    }

    if (process.env.NODE_ENV === 'production') {
        const dist = fileURLToPath(new URL('../dist/', import.meta.url));
        app.use(express.static(dist));
        app.get('/{*path}', (req, res) => {
            res.sendFile(fileURLToPath(new URL('../dist/index.html', import.meta.url)));
        });
    } else {
        const { createServer } = await import('vite');
        const vite = await createServer({
            root: projectRoot,
            server: { middlewareMode: true },
            appType: 'spa',
        });
        app.use(vite.middlewares);
    }

    const server = app.listen(Number(port), () => {
        console.log(`Servidor disponible en http://localhost:${port}`);
    });
    server.on('error', (error) => {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    });
}

startServer().catch((error) => {
    console.error('Error al iniciar el servidor:', error);
    process.exitCode = 1;
});