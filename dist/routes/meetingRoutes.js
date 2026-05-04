"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var crypto = require("crypto");
var express = require("express");
var jwt = require("jsonwebtoken");
var Meeting = require("../models/Meeting");
var User = require("../models/User");
var router = express.Router();
var getTokenUser = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req) {
    var authHeader, decoded, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          authHeader = req.headers.authorization;
          if (authHeader !== null && authHeader !== void 0 && authHeader.startsWith("Bearer ")) {
            _context.n = 1;
            break;
          }
          return _context.a(2, null);
        case 1:
          _context.p = 1;
          decoded = jwt.verify(authHeader.split(" ")[1], process.env.JWT_SECRET || "development-secret");
          return _context.a(2, User.findById(decoded.id));
        case 2:
          _context.p = 2;
          _t = _context.v;
          return _context.a(2, null);
      }
    }, _callee, null, [[1, 2]]);
  }));
  return function getTokenUser(_x) {
    return _ref.apply(this, arguments);
  };
}();
var serializeMeeting = function serializeMeeting(meeting) {
  var liveParticipants = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
  return {
    roomId: meeting.roomId,
    title: meeting.title,
    startTime: meeting.startTime,
    endTime: meeting.endTime,
    createdBy: meeting.createdBy,
    participantCount: meeting.participantCount,
    participants: meeting.participants,
    liveParticipantCount: liveParticipants.length,
    liveParticipants: liveParticipants
  };
};
router.post("/", /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var _req$body$title, _req$body$createdByNa, tokenUser, now, title, startTime, endTime, meeting, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          _context2.n = 1;
          return getTokenUser(req);
        case 1:
          tokenUser = _context2.v;
          now = new Date();
          title = ((_req$body$title = req.body.title) === null || _req$body$title === void 0 ? void 0 : _req$body$title.trim()) || "".concat((tokenUser === null || tokenUser === void 0 ? void 0 : tokenUser.name) || "Guest", "'s meeting");
          startTime = req.body.startTime ? new Date(req.body.startTime) : now;
          endTime = req.body.endTime ? new Date(req.body.endTime) : new Date(startTime.getTime() + 60 * 60 * 1000);
          if (!(Number.isNaN(startTime.getTime()) || Number.isNaN(endTime.getTime()))) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, res.status(400).json({
            message: "Start time and end time must be valid dates."
          }));
        case 2:
          if (!(endTime <= startTime)) {
            _context2.n = 3;
            break;
          }
          return _context2.a(2, res.status(400).json({
            message: "End time must be after start time."
          }));
        case 3:
          _context2.n = 4;
          return Meeting.create({
            roomId: crypto.randomUUID(),
            title: title,
            startTime: startTime,
            endTime: endTime,
            createdBy: {
              userId: (tokenUser === null || tokenUser === void 0 ? void 0 : tokenUser._id) || null,
              name: (tokenUser === null || tokenUser === void 0 ? void 0 : tokenUser.name) || ((_req$body$createdByNa = req.body.createdByName) === null || _req$body$createdByNa === void 0 ? void 0 : _req$body$createdByNa.trim()) || "Guest User",
              email: (tokenUser === null || tokenUser === void 0 ? void 0 : tokenUser.email) || null
            }
          });
        case 4:
          meeting = _context2.v;
          return _context2.a(2, res.status(201).json({
            meeting: serializeMeeting(meeting)
          }));
        case 5:
          _context2.p = 5;
          _t2 = _context2.v;
          return _context2.a(2, res.status(500).json({
            message: _t2.message || "Unable to create meeting."
          }));
      }
    }, _callee2, null, [[0, 5]]);
  }));
  return function (_x2, _x3) {
    return _ref2.apply(this, arguments);
  };
}());
router.get("/:roomId", /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var meeting, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return Meeting.findOne({
            roomId: req.params.roomId
          });
        case 1:
          meeting = _context3.v;
          if (meeting) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, res.status(404).json({
            valid: false,
            message: "Meeting ID is not valid."
          }));
        case 2:
          return _context3.a(2, res.json({
            valid: true,
            meeting: serializeMeeting(meeting)
          }));
        case 3:
          _context3.p = 3;
          _t3 = _context3.v;
          return _context3.a(2, res.status(500).json({
            valid: false,
            message: _t3.message || "Unable to verify meeting."
          }));
      }
    }, _callee3, null, [[0, 3]]);
  }));
  return function (_x4, _x5) {
    return _ref3.apply(this, arguments);
  };
}());
module.exports = {
  meetingRouter: router,
  serializeMeeting: serializeMeeting
};