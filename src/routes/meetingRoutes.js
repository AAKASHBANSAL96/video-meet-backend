const crypto = require("crypto");
const express = require("express");
const jwt = require("jsonwebtoken");

const Meeting = require("../models/Meeting");
const User = require("../models/User");

const router = express.Router();

const getTokenUser = async (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  try {
    const decoded = jwt.verify(authHeader.split(" ")[1], process.env.JWT_SECRET || "development-secret");
    return User.findById(decoded.id);
  } catch (_error) {
    return null;
  }
};

const serializeMeeting = (meeting, liveParticipants = []) => ({
  roomId: meeting.roomId,
  title: meeting.title,
  startTime: meeting.startTime,
  endTime: meeting.endTime,
  createdBy: meeting.createdBy,
  participantCount: meeting.participantCount,
  participants: meeting.participants,
  liveParticipantCount: liveParticipants.length,
  liveParticipants,
});

router.post("/", async (req, res) => {
  try {
    const tokenUser = await getTokenUser(req);
    const now = new Date();
    const title = req.body.title?.trim() || `${tokenUser?.name || "Guest"}'s meeting`;
    const startTime = req.body.startTime ? new Date(req.body.startTime) : now;
    const endTime = req.body.endTime ? new Date(req.body.endTime) : new Date(startTime.getTime() + 60 * 60 * 1000);

    if (Number.isNaN(startTime.getTime()) || Number.isNaN(endTime.getTime())) {
      return res.status(400).json({ message: "Start time and end time must be valid dates." });
    }

    if (endTime <= startTime) {
      return res.status(400).json({ message: "End time must be after start time." });
    }

    const meeting = await Meeting.create({
      roomId: crypto.randomUUID(),
      title,
      startTime,
      endTime,
      createdBy: {
        userId: tokenUser?._id || null,
        name: tokenUser?.name || req.body.createdByName?.trim() || "Guest User",
        email: tokenUser?.email || null,
      },
    });

    return res.status(201).json({ meeting: serializeMeeting(meeting) });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to create meeting." });
  }
});

router.get("/:roomId", async (req, res) => {
  try {
    const meeting = await Meeting.findOne({ roomId: req.params.roomId });

    if (!meeting) {
      return res.status(404).json({ valid: false, message: "Meeting ID is not valid." });
    }

    return res.json({ valid: true, meeting: serializeMeeting(meeting) });
  } catch (error) {
    return res.status(500).json({ valid: false, message: error.message || "Unable to verify meeting." });
  }
});

module.exports = {
  meetingRouter: router,
  serializeMeeting,
};
