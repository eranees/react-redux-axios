const express = require("express")
const cors = require("cors")
const jwt = require("jsonwebtoken")

const database = [
  { email: 'anees@gmail.com', password: 'Anees@123' },
  { email: 'saqib@gmail.com', password: 'Saqib@123' }

]

const app = express()
app.use(express.json());
app.use(cors())

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = database.find((dbUser) => dbUser.email === email && dbUser.password === password);
  if (!user) {
    return res.status(401).json({
      message: 'Invalid email or password',
    })
  }

  const payload = { email: user.email };
  const accessToken = jwt.sign(payload, 'jwt-secret', {
    algorithm: 'HS256',
    expiresIn: '1h',
  });

  return res.json({
    accessToken,
  })
})


app.get('/dashboard', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization header missing or malformed' });
  }

  const token = authHeader.slice(7);

  try {

    const payload = jwt.verify(token, "jwt-secret", {
      algorithms: ['HS256'],
    });

    return res.json({
      message: `You are authentic user: ${payload}`,
    })

  } catch (error) {
    console.log(error)
    return res.status(401).json({
      message: 'Invalid email or password',
    })
  }



})

app.listen(3000, () => console.log('Server is running on port 3000'))