exports.signupuser = (req,res) => {

  const { username, userpassword } = req.body;

  if (!username || !userpassword) {
    return res.json({ message: "Please enter username and password" });
  }

  User.findOne({ username: username })
    .then((data) => {
      if (data) {
        return res.json({ message: "User already exists" });
      }
      const newUser = new User({
        username: username,
        userpassword: userpassword,
      });
      return newUser.save()
      .then((savedUser) => {
        res.json({
          message: "Signup successful",
          username: savedUser.username,
        });
      })
      .catch((err)=>{
        console.log("somthing wrong please try again");
         res.status(500).json({
                        message: "Something went wrong"
                    });
      })
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ message: "Something went wrong" });
    });

}
exports.loginuser = (req,res) => {
  
  const {username,userpassword} = req.body;
  if(username && userpassword){
   User.findOne({username:username})
   .then((data)=>{
    if(data){
     console.log("user logged in success fully");
    res.json({username:username,userpassword:userpassword});
    }
    else{
      res.json({message:"user name and pass are not matched"})
    console.log("name and pass is not matched");
    }
   })
   .catch((err)=>{
    res.json({message:"please try again"})
    console.log("something wrong");
   })
  }

}
 exports.deleteuser = (req,res) => {
 
    const {username} = req.body;
  User.findOneAndDelete({ username: username })
    .then((result) => {
      console.log(result);
      res.json({ message: "account is deleted" });
    })
    .catch((error) => {
      console.log(error);
      res.json({ message: "something wrong please try again" });
    });

}