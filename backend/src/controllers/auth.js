const users = [];
exports.getAllUsers = (req, res) => {
  res.json({ users: users });};

exports.signupUser = (req, res) => {
  const { username, password } = req.body;
  const isUserAlreadyPresent = users.find((value) => {
    return value.username === username;
  });
  if (isUserAlreadyPresent) {
    return res.json({ success: false, message: "username already exists" });
  }
  users.push(req.body);
  console.log({ users });
  res.json({ success: true, message: "registered successfully" });
};

exports.loginUser = (req, res) => {
  const { username, password } = req.body;

  const user = users.find((value) => {
    if (value.username === username && value.password === password) {
      return true;
    } else {      return false;    }
  });
  if (user) {
    res.json({ success: true, message: "logged in successfully" });
  } else {
      res.json({ success: false, message: "not logged in successfully" });
  }
};
