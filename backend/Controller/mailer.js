
import nodemailer from 'nodemailer';

function Mailer(Email,Password){

    
let transporter = nodemailer.createTransport({

  service: 'gmail',
  auth: {
    user: 'krishikaraut1821@gmail.com',
    pass: 'uafdszbebgbjiaxs'
  }
});

let mailOptions = {
  from: 'krishikaraut1821@gmail.com',
  to: Email,
subject: '🎉 Thanks for registering on Waggy!',
  html: '<h1>Welcome to our service </h1><h2>You have successfully Registered on our Website</h2>'+"<p>Your credential is Mail:"+Email+"</p>"+"<p>Your Password is :"+Password+"</p>"
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
    
}

export default Mailer