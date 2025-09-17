import app from './app'
import colors from 'colors';

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(colors.cyan(`Rest API en el puerto ${port}`));
})

