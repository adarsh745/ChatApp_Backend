const e = require("express");
const Messages = require("../models/mesage.models");
const { image } = require("../lib/Cloudinary").default;

const getmessages = async (req, res) => {
  try {
    const myID = req.user._id;
    const { id: userToChat } = req.params;
    const messages = await Messages.find({
      $or: [
        { senderId: myID, receiverId: userToChat },
        { senderId: userToChat, receiverId: myID },
      ],
    });

    res.status(200).json({ messages: "messages send succes", messages });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "error in sending mesages " });
  }
};

const postmesges = async (req, res) => {
  try {
    const { image, text } = req.body;

    const senderId = req.user._id;
    const receiverId = req.params;

    if (!senderId) {
      res.status(500).json("sneder id not found");
    }
    if (!receiverId) {
      res.status(404).json("recieverId id not found");
    }

    let imgUrl;
    if (image) {
      const profileResponse = await cloudinary.uploader.upload(profilePic);
      imgUrl = profileResponse.secure_url;
    }

    const newMessages = new Messages({
      senderId:senderId,
      receiverId:receiverId,
      image: imgUrl,
      text,
    });

    await newMessages.save();

    // the socket.io goes hear
    res.status(200).json(newMessages);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "error in sending mesages " });
  }
};

module.exports = { getmessages, postmesges };
