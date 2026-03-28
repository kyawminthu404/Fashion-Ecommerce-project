import express from 'express'
import cors from 'cors'

const app = express();

app.use(express.json());
app.use(cors());

//import endpoint
import userRouter from './routes/users.routes.js'
import productRouter from './routes/products.routes.js'
import cartRouter from './routes/cart.routes.js'
import orderRouter from './routes/orders.routes.js'

app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

export default app;