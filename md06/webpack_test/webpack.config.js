const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const htmlPlugin = new HtmlWebpackPlugin({
   template: './src/index.html',
   filename: 'index.html',
});
const VueLoaderPlugin = require('vue-loader/lib/plugin');

module.exports = {
    // 编译模式
    mode: 'development',// development  production
    entry: path.join(__dirname, './src/index.js'),
    output: {
        // 输出文件的存放路径
        path: path.join(__dirname, './dist'),
        // 输出文件的名称
        filename: 'bundle.js',
    },
    plugins: [htmlPlugin, new VueLoaderPlugin()],
    module: {
        rules: [
            {test: /\.css$/, use: ['style-loader', 'css-loader', 'postcss-loader']},
            {test: /\.less$/, use: ['style-loader', 'css-loader', 'less-loader']},
            {test: /\.scss$/, use: ['style-loader', 'css-loader', 'sass-loader']},
            /*limit 用来指定图片的大小，单位是字节(byte),只有小于 limit 大小的图片，才会被转为 base64 图片*/
            {test: /\.jpg|png|gif|bmp|ico|ttf|eot|svg|woff|woff2$/, use: ['url-loader?limit=16941']},
            {test: /\.js$/, use: ['babel-loader'], exclude: /node_modules/},
            {test: /\.vue$/, use: ['vue-loader']},
        ]
    }
}