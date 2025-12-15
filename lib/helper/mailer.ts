import nodemailer from 'nodemailer';
import User from '@/lib/models/userModel';
import bcryptjs from 'bcryptjs';


export const sendEmail = async ({email, emailType, userId}:any) =>{
  try {

   const hashedToken =  await bcryptjs.hash(userId.toString(), 10);

    if(emailType === "VERIFY"){
      await User.findByIdAndUpdate(userId, {verifyToken: hashedToken, verifyTokenExpiry: Date.now()+ 3600000} )

    }else if (emailType === "RESET"){
       await User.findByIdAndUpdate(userId, {forgotPasswordToken: hashedToken,  forgotPasswordExpiry: Date.now()+ 3600000} )
     }
     else{
      throw new Error("email type is not valid");
     }
    

// Looking to send emails in production? Check out our Email API/SMTP product!
const  transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "515959d4619aeb",
    pass: "4dc237f6d4b48e"
  }
});

const mailOptions = 
{
    from: 'jatin@jay.ai',// sender address
    to: email, // list of receivers,
    subject: emailType === "VERIFY_EMAIL" ? "Verify your email address" : "Reset your password", // subject line
    html: `<p>Click <a href="${process.env.DOMAIN}/ verifyemail ?token${hashedToken}"> here</a> to $ {emailType ==="VERIFY | ? "VERIFY YOUR EMAIL" : "RESET YOUR PASSWORD}
    OR copy and paste the link below in your browser , <br> 
    ${process.env.DOMAIN}/verifyemail?token= ${hashedToken} </p>`,
     // HTML body
  };

  const mailResponse = await transporter.sendMail(mailOptions);
  console.log("Message sent: %s", mailResponse.messageId);

  return mailResponse;

  } catch (error:any) {

    throw new Error(error.message);
  }
} 
