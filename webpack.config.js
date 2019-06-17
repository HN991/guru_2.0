module.exports = {
    module: {
        rules: [
            {
                test: /\.scss$/,
                loader: ['raw-loader', 'sass-loader'],
                exclude: [helpers.root('src/index.html')]
            },
      
            /* {
                test: /\.scss$/,
                use: [{
                    loader: "style-loader" // creates style nodes from JS strings
                }, {
                    loader: "css-loader" // translates CSS into CommonJS
                }, {
                    loader: "sass-loader?config=otherSassLoaderConfig" // compiles Sass to CSS
                }]
            } */

            /* {
                test: /\.(png|jpe?g|gif|svg|woff|woff2|ttf|eot|ico)$/,
                loaders: 'file-loader?name=assets/[name]-[hash].[ext]'
            },
            {
                test: /\.css$/,
                exclude: helpers.root('src', 'app'),
                loaders: ExtractTextPlugin.extract({ fallbackLoader: 'style-loader', loader: 'css-loader?sourceMap' })
            },
            {
                test: /\.sass$/,
                include: helpers.root('src', 'app'),
                loaders: ['css-to-string-loader','css-loader','sass-loader'] 
            },
            {
                test: /\.css$/,
                include: helpers.root('src', 'app'),
                loaders: ['css-to-string-loader','css-loader']
            } */
        ]
    }
};