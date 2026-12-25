import mysql from 'mysql2/promise';

const connectToMySQL = async () => {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'tiendaVirtual'
        });
        console.log('Connected to MySQL');
        return connection;
    } catch (error) {
        console.error('Error connecting to MySQL', error);
    }
}

export { connectToMySQL };