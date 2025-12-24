// // 


// // userauth.js
// import jwt from 'jsonwebtoken';

// export const generateToken = (userid, res) => {
//   const token = jwt.sign({ userid }, process.env.JWT_KEY, {
//     expiresIn: '7d',
//   });

//   res.cookie('jwt', token, {
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//     httpOnly: true,
//     sameSite: 'strict',
//     secure: process.env.NODE_ENV !== 'development',
//   });

//   return token; // just return token; don't send response here
// };

// userauth.js
import jwt from 'jsonwebtoken';

export const generateToken = (userid, res) => {
  const token = jwt.sign({ userid }, process.env.JWT_KEY, {
    expiresIn: '7d',
  });

  res.cookie('jwt', token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV !== 'development', // only HTTPS in prod
  });

  return token;
};
