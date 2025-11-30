const express = require('express');
const bodyparser = require('body-parser');
const dontenvx = require('@dotenvx/dotenvx');
dontenvx.config('.env');
const database = require('./configs/database');
const { router } = require('./routes');
const session = require('express-session');
const passport = require('./middleware/passport')
const LocalStrategy = require('./middleware/passport')

const app = express();

// ------- port -------  //
const port = process.env.PORT;

// ============== set and use ================= //

app.set('view engine', 'ejs');
app.use(bodyparser.urlencoded({ extended: true }));

app.use(session({
    secret:'user',
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 1000 * 60 * 60 * 24 * 30}
}))
app.use(passport.initialize())
app.use(passport.session())

app.use(express.static('public'))
app.use('/uploads', express.static(__dirname + '/uploads'))
app.use('/', router)

// ============== port listen ============== //

app.listen(port, error => {
  if (error) {
    console.log(error.message);
  } else {
    database;
    console.log('server is started');
    console.log('http://localhost:' + port);
  }
});
