require('dotenv').config();

const express = require('express');
const pool = require('./database');
const cors = require('cors')
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const port = process.env.PORT || 3000;

const app = express();

app.use(cors({ origin: 'http://localhost:3001', credentials: true }));

app.use(express.json());
app.use(cookieParser());

const secret = process.env.JWT_SECRET;
const maxAge = 60 * 60;
const generateJWT = (id) => {
    return jwt.sign({ id }, secret, { expiresIn: maxAge })
}

// Lets a request through only if it has a valid JWT cookie
const requireAuth = (req, res, next) => {
    try {
        jwt.verify(req.cookies.jwt, secret);
        next();
    } catch (err) {
        res.status(401).json({ error: "Not authenticated" });
    }
};

// Protects all post routes below
app.use('/api/posts', requireAuth);

app.post('/api/posts', async(req, res) => {
    try {
        console.log("a post request has arrived");
        const post = req.body;

        console.log("Received data:", post);

        const newpost = await pool.query(
            "INSERT INTO posttable(body) VALUES ($1) RETURNING *",
            [post.body]
        );

        res.status(201).json(newpost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/posts', async(req, res) => {
    try {
        console.log("get posts request has arrived");
        const posts = await pool.query(
            "SELECT * FROM posttable ORDER BY date DESC"
        );
        res.json(posts.rows);
    } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Internal server error" });
    }
});

app.get('/api/posts/:id', async(req, res) => {
    try {
        console.log("get a post with route parameter  request has arrived");
        const { id } = req.params;
        const posts = await pool.query(
            "SELECT * FROM posttable WHERE id = $1", [id]
        );
        if (posts.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }
        res.json(posts.rows[0]);
    } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Internal server error" });
    }
});

app.put('/api/posts/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const post = req.body;

        console.log("update request has arrived");

        const updatepost = await pool.query(
            "UPDATE posttable SET body = $2 WHERE id = $1 RETURNING *",
            [id, post.body]
        );

        if (updatepost.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }

        res.json(updatepost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to update post" });
    }
});

app.delete('/api/posts/:id', async(req, res) => {
    try {
        const { id } = req.params;
        console.log("delete a post request has arrived");
        const deletepost = await pool.query(
            "DELETE FROM posttable WHERE id = $1 RETURNING*", [id]
        );
        if (deletepost.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }
        res.json(deletepost);
    } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Internal server error" });
    }
});

app.delete('/api/posts', async(req, res) => {
    try {
        console.log("delete all posts request has arrived");

        await pool.query("DELETE FROM posttable");

        res.json({ message: "All posts deleted successfully" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to delete all posts" });
    }
});


app.post('/auth/signup', async(req, res) => {
    try {
        console.log("a signup request has arrived");
        //console.log(req.body);
        const { email, password } = req.body;

        // Makes sure that the email is not already registered
        const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (existingUser.rows.length > 0) return res.status(409).json({ error: "User already exists" });

        const salt = await bcrypt.genSalt(); //  generates the salt, i.e., a random string
        const bcryptPassword = await bcrypt.hash(password, salt) // hash the password and the salt 
        const authUser = await pool.query( // insert the user and the hashed password into the database
            "INSERT INTO users(email, password) values ($1, $2) RETURNING*", [email, bcryptPassword]
        );
        console.log(authUser.rows[0].id);
        const token = await generateJWT(authUser.rows[0].id); // generates a JWT by taking the user id as an input (payload)
        //console.log(token);
        //res.cookie("isAuthorized", true, { maxAge: 1000 * 60, httpOnly: true });
        //res.cookie('jwt', token, { maxAge: 6000000, httpOnly: true });
        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: authUser.rows[0].id })
            .send;
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});


app.post('/auth/login', async(req, res) => {
    try {
        console.log("a login request has arrived");
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        // Same message for both cases, so the page doesn't reveal which emails are registered
        if (user.rows.length === 0) return res.status(401).json({ error: "Invalid email or password" });
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) return res.status(401).json({ error: "Invalid email or password" });
        const token = await generateJWT(user.rows[0].id);
        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: user.rows[0].id })
            .send;
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

app.get('/auth/authenticate', async(req, res) => {
    console.log('authentication request has been arrived');
    const token = req.cookies.jwt; // assign the token named jwt to the token const
    //console.log("token " + token);
    let authenticated = false; // a user is not authenticated until proven the opposite
    try {
        if (token) { //checks if the token exists
            //jwt.verify(token, secretOrPublicKey, [options, callback]) verify a token
            await jwt.verify(token, secret, (err) => { //token exists, now we try to verify it
                if (err) { // not verified, redirect to login page
                    console.log(err.message);
                    console.log('token is not verified');
                    res.send({ "authenticated": authenticated }); // authenticated = false
                } else { // token exists and it is verified 
                    console.log('author is authenticated');
                    authenticated = true;
                    res.send({ "authenticated": authenticated }); // authenticated = true
                }
            })
        } else { //applies when the token does not exist
            console.log('author is not authenticated');
            res.send({ "authenticated": authenticated }); // authenticated = false
        }
    } catch (err) {
        console.error(err.message);
        res.status(400).send(err.message);
    }
});

app.get('/auth/logout', (req, res) => {
    console.log('delete jwt request arrived');
    res.status(202).clearCookie('jwt').json({ "Msg": "cookie cleared" }).send
});

app.listen(port, () => {
    console.log("Server is listening to port " + port)
});