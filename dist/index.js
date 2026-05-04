"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
require("dotenv").config();
var express = require("express");
var cors = require("cors");
var http = require("http");
var path = require("path");
var fs = require("fs");
var mongoose = require("mongoose");
var passport = require("passport");
var _require = require("passport-google-oauth20"),
  GoogleStrategy = _require.Strategy;
var _require2 = require("peer"),
  ExpressPeerServer = _require2.ExpressPeerServer;
var _require3 = require("socket.io"),
  Server = _require3.Server;
var User = require("./models/User");
var Meeting = require("./models/Meeting");
var authRoutes = require("./routes/authRoutes");
var _require4 = require("./routes/meetingRoutes"),
  meetingRouter = _require4.meetingRouter;
var app = express();
var server = http.createServer(app);
var io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});
var port = process.env.PORT || 3030;
var clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
var users = {};
var emitParticipants = function emitParticipants(roomID) {
  io["in"](roomID).emit("participants", users[roomID] || []);
};
var peerServer = ExpressPeerServer(server, {
  debug: true,
  path: "/"
});
var connectDatabase = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var mongoUri;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          mongoUri = process.env.MONGODB_URI;
          if (mongoUri) {
            _context.n = 1;
            break;
          }
          console.warn("MONGODB_URI is not configured. Auth routes will fail until it is set.");
          return _context.a(2);
        case 1:
          _context.n = 2;
          return mongoose.connect(mongoUri);
        case 2:
          console.log("MongoDB connected");
        case 3:
          return _context.a(2);
      }
    }, _callee);
  }));
  return function connectDatabase() {
    return _ref.apply(this, arguments);
  };
}();
var createGoogleStrategy = function createGoogleStrategy() {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.warn("Google OAuth credentials are missing. Google login will stay unavailable.");
    return;
  }
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/auth/google/callback"
  }, /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_accessToken, _refreshToken, profile, done) {
      var _profile$emails, primaryEmail, user, _t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            _context2.p = 0;
            primaryEmail = (_profile$emails = profile.emails) === null || _profile$emails === void 0 || (_profile$emails = _profile$emails[0]) === null || _profile$emails === void 0 ? void 0 : _profile$emails.value;
            _context2.n = 1;
            return User.findOne({
              $or: [{
                googleId: profile.id
              }, {
                email: primaryEmail
              }]
            });
          case 1:
            user = _context2.v;
            if (user) {
              _context2.n = 3;
              break;
            }
            _context2.n = 2;
            return User.create({
              googleId: profile.id,
              name: profile.displayName || (primaryEmail === null || primaryEmail === void 0 ? void 0 : primaryEmail.split("@")[0]) || "Google User",
              email: primaryEmail
            });
          case 2:
            user = _context2.v;
            _context2.n = 4;
            break;
          case 3:
            if (user.googleId) {
              _context2.n = 4;
              break;
            }
            user.googleId = profile.id;
            if (!user.name && profile.displayName) {
              user.name = profile.displayName;
            }
            _context2.n = 4;
            return user.save();
          case 4:
            done(null, user);
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t = _context2.v;
            done(_t, null);
          case 6:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 5]]);
    }));
    return function (_x, _x2, _x3, _x4) {
      return _ref2.apply(this, arguments);
    };
  }()));
};
connectDatabase()["catch"](function (error) {
  console.error("MongoDB connection error:", error.message);
});
createGoogleStrategy();
app.use(cors({
  origin: clientUrl,
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));
app.use(express["static"](path.join(__dirname, "public")));
app.use(passport.initialize());
app.use("/peerjs", peerServer);
app.use("/api/auth", authRoutes);
app.use("/api/meetings", meetingRouter);
var distPath = path.join(__dirname, "client", "dist");
var distIndexPath = path.join(distPath, "index.html");
if (fs.existsSync(distPath) && fs.existsSync(distIndexPath)) {
  app.use(express["static"](distPath));
  app.get("*", function (req, res, next) {
    if (req.path.startsWith("/api/") || req.path.startsWith("/peerjs") || req.path.startsWith("/socket.io")) {
      return next();
    }
    return res.sendFile(distIndexPath);
  });
} else {
  app.get("*", function (req, res, next) {
    if (req.path.startsWith("/api/") || req.path.startsWith("/peerjs") || req.path.startsWith("/socket.io")) {
      return next();
    }
    return res.redirect("".concat(clientUrl).concat(req.originalUrl));
  });
}
io.on("connection", function (socket) {
  socket.on("join-room", /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(roomID, userID, username) {
      var meeting, participantIndex;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return Meeting.findOne({
              roomId: roomID
            });
          case 1:
            meeting = _context3.v;
            if (meeting) {
              _context3.n = 2;
              break;
            }
            socket.emit("meeting-invalid", {
              message: "Meeting ID is not valid."
            });
            return _context3.a(2);
          case 2:
            users[roomID] = (users[roomID] || []).filter(function (user) {
              return user.socketId !== socket.id && user.id !== userID;
            });
            users[roomID].push({
              id: userID,
              socketId: socket.id,
              name: username,
              video: true,
              audio: true
            });
            participantIndex = meeting.participants.findIndex(function (participant) {
              return participant.peerId === userID;
            });
            if (participantIndex >= 0) {
              meeting.participants[participantIndex].name = username;
              meeting.participants[participantIndex].joinedAt = new Date();
              meeting.participants[participantIndex].leftAt = null;
            } else {
              meeting.participants.push({
                peerId: userID,
                name: username
              });
            }
            _context3.n = 3;
            return meeting.save();
          case 3:
            socket.join(roomID);
            socket.broadcast.to(roomID).emit("user-connected", userID, username);
            socket.on("message", function (message) {
              io["in"](roomID).emit("message", message, userID, username);
            });
            emitParticipants(roomID);
            socket.on("mute-mic", function () {
              var _users$roomID;
              (_users$roomID = users[roomID]) === null || _users$roomID === void 0 || _users$roomID.forEach(function (user) {
                if (user.id === userID) {
                  user.audio = false;
                }
              });
              emitParticipants(roomID);
            });
            socket.on("unmute-mic", function () {
              var _users$roomID2;
              (_users$roomID2 = users[roomID]) === null || _users$roomID2 === void 0 || _users$roomID2.forEach(function (user) {
                if (user.id === userID) {
                  user.audio = true;
                }
              });
              emitParticipants(roomID);
            });
            socket.on("stop-video", function () {
              var _users$roomID3;
              (_users$roomID3 = users[roomID]) === null || _users$roomID3 === void 0 || _users$roomID3.forEach(function (user) {
                if (user.id === userID) {
                  user.video = false;
                }
              });
              emitParticipants(roomID);
            });
            socket.on("play-video", function () {
              var _users$roomID4;
              (_users$roomID4 = users[roomID]) === null || _users$roomID4 === void 0 || _users$roomID4.forEach(function (user) {
                if (user.id === userID) {
                  user.video = true;
                }
              });
              emitParticipants(roomID);
            });
            socket.on("disconnect", function () {
              socket.broadcast.to(roomID).emit("user-disconnected", userID, username);
              users[roomID] = (users[roomID] || []).filter(function (user) {
                return user.socketId !== socket.id;
              });
              Meeting.updateOne({
                roomId: roomID,
                "participants.peerId": userID
              }, {
                $set: {
                  "participants.$.leftAt": new Date()
                }
              })["catch"](function (error) {
                console.error("Unable to update meeting participant:", error.message);
              });
              if (users[roomID].length === 0) {
                delete users[roomID];
              } else {
                emitParticipants(roomID);
              }
            });
          case 4:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return function (_x5, _x6, _x7) {
      return _ref3.apply(this, arguments);
    };
  }());
});
server.listen(port, function () {
  console.log("App is listening on port ".concat(port));
});