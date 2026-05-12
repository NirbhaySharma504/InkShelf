import { createHash as e, randomUUID as t } from "node:crypto";
import { promises as n } from "node:fs";
import r from "node:path";
import { fileURLToPath as i } from "node:url";
import { BrowserWindow as a, app as o, dialog as s, ipcMain as c, nativeImage as l, shell as u } from "electron";
//#region \0rolldown/runtime.js
var d = Object.create, f = Object.defineProperty, p = Object.getOwnPropertyDescriptor, m = Object.getOwnPropertyNames, h = Object.getPrototypeOf, g = Object.prototype.hasOwnProperty, _ = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), v = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = m(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !g.call(e, s) && s !== n && f(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = p(t, s)) || r.enumerable
	});
	return e;
}, ee = (e, t, n) => (n = e == null ? {} : d(h(e)), v(t || !e || !e.__esModule ? f(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), y = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), b = /* @__PURE__ */ _(((e, t) => {
	typeof process > "u" || !process.version || process.version.indexOf("v0.") === 0 || process.version.indexOf("v1.") === 0 && process.version.indexOf("v1.8.") !== 0 ? t.exports = { nextTick: n } : t.exports = process;
	function n(e, t, n, r) {
		if (typeof e != "function") throw TypeError("\"callback\" argument must be a function");
		var i = arguments.length, a, o;
		switch (i) {
			case 0:
			case 1: return process.nextTick(e);
			case 2: return process.nextTick(function() {
				e.call(null, t);
			});
			case 3: return process.nextTick(function() {
				e.call(null, t, n);
			});
			case 4: return process.nextTick(function() {
				e.call(null, t, n, r);
			});
			default:
				for (a = Array(i - 1), o = 0; o < a.length;) a[o++] = arguments[o];
				return process.nextTick(function() {
					e.apply(null, a);
				});
		}
	}
})), x = /* @__PURE__ */ _(((e, t) => {
	var n = {}.toString;
	t.exports = Array.isArray || function(e) {
		return n.call(e) == "[object Array]";
	};
})), S = /* @__PURE__ */ _(((e, t) => {
	t.exports = y("stream");
})), C = /* @__PURE__ */ _(((e, t) => {
	var n = y("buffer"), r = n.Buffer;
	function i(e, t) {
		for (var n in e) t[n] = e[n];
	}
	r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? t.exports = n : (i(n, e), e.Buffer = a);
	function a(e, t, n) {
		return r(e, t, n);
	}
	i(r, a), a.from = function(e, t, n) {
		if (typeof e == "number") throw TypeError("Argument must not be a number");
		return r(e, t, n);
	}, a.alloc = function(e, t, n) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		var i = r(e);
		return t === void 0 ? i.fill(0) : typeof n == "string" ? i.fill(t, n) : i.fill(t), i;
	}, a.allocUnsafe = function(e) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		return r(e);
	}, a.allocUnsafeSlow = function(e) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		return n.SlowBuffer(e);
	};
})), w = /* @__PURE__ */ _(((e) => {
	function t(e) {
		return Array.isArray ? Array.isArray(e) : h(e) === "[object Array]";
	}
	e.isArray = t;
	function n(e) {
		return typeof e == "boolean";
	}
	e.isBoolean = n;
	function r(e) {
		return e === null;
	}
	e.isNull = r;
	function i(e) {
		return e == null;
	}
	e.isNullOrUndefined = i;
	function a(e) {
		return typeof e == "number";
	}
	e.isNumber = a;
	function o(e) {
		return typeof e == "string";
	}
	e.isString = o;
	function s(e) {
		return typeof e == "symbol";
	}
	e.isSymbol = s;
	function c(e) {
		return e === void 0;
	}
	e.isUndefined = c;
	function l(e) {
		return h(e) === "[object RegExp]";
	}
	e.isRegExp = l;
	function u(e) {
		return typeof e == "object" && !!e;
	}
	e.isObject = u;
	function d(e) {
		return h(e) === "[object Date]";
	}
	e.isDate = d;
	function f(e) {
		return h(e) === "[object Error]" || e instanceof Error;
	}
	e.isError = f;
	function p(e) {
		return typeof e == "function";
	}
	e.isFunction = p;
	function m(e) {
		return e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string" || typeof e == "symbol" || e === void 0;
	}
	e.isPrimitive = m, e.isBuffer = y("buffer").Buffer.isBuffer;
	function h(e) {
		return Object.prototype.toString.call(e);
	}
})), T = /* @__PURE__ */ _(((e, t) => {
	typeof Object.create == "function" ? t.exports = function(e, t) {
		t && (e.super_ = t, e.prototype = Object.create(t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }));
	} : t.exports = function(e, t) {
		if (t) {
			e.super_ = t;
			var n = function() {};
			n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
		}
	};
})), E = /* @__PURE__ */ _(((e, t) => {
	try {
		var n = y("util");
		/* istanbul ignore next */
		if (typeof n.inherits != "function") throw "";
		t.exports = n.inherits;
	} catch {
		/* istanbul ignore next */
		t.exports = T();
	}
})), D = /* @__PURE__ */ _(((e, t) => {
	function n(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	var r = C().Buffer, i = y("util");
	function a(e, t, n) {
		e.copy(t, n);
	}
	t.exports = function() {
		function e() {
			n(this, e), this.head = null, this.tail = null, this.length = 0;
		}
		return e.prototype.push = function(e) {
			var t = {
				data: e,
				next: null
			};
			this.length > 0 ? this.tail.next = t : this.head = t, this.tail = t, ++this.length;
		}, e.prototype.unshift = function(e) {
			var t = {
				data: e,
				next: this.head
			};
			this.length === 0 && (this.tail = t), this.head = t, ++this.length;
		}, e.prototype.shift = function() {
			if (this.length !== 0) {
				var e = this.head.data;
				return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, e;
			}
		}, e.prototype.clear = function() {
			this.head = this.tail = null, this.length = 0;
		}, e.prototype.join = function(e) {
			if (this.length === 0) return "";
			for (var t = this.head, n = "" + t.data; t = t.next;) n += e + t.data;
			return n;
		}, e.prototype.concat = function(e) {
			if (this.length === 0) return r.alloc(0);
			for (var t = r.allocUnsafe(e >>> 0), n = this.head, i = 0; n;) a(n.data, t, i), i += n.data.length, n = n.next;
			return t;
		}, e;
	}(), i && i.inspect && i.inspect.custom && (t.exports.prototype[i.inspect.custom] = function() {
		var e = i.inspect({ length: this.length });
		return this.constructor.name + " " + e;
	});
})), O = /* @__PURE__ */ _(((e, t) => {
	var n = b();
	function r(e, t) {
		var r = this, i = this._readableState && this._readableState.destroyed, o = this._writableState && this._writableState.destroyed;
		return i || o ? (t ? t(e) : e && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, n.nextTick(a, this, e)) : n.nextTick(a, this, e)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(e || null, function(e) {
			!t && e ? r._writableState ? r._writableState.errorEmitted || (r._writableState.errorEmitted = !0, n.nextTick(a, r, e)) : n.nextTick(a, r, e) : t && t(e);
		}), this);
	}
	function i() {
		this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
	}
	function a(e, t) {
		e.emit("error", t);
	}
	t.exports = {
		destroy: r,
		undestroy: i
	};
})), k = /* @__PURE__ */ _(((e, t) => {
	t.exports = y("util").deprecate;
})), A = /* @__PURE__ */ _(((e, t) => {
	var n = b();
	t.exports = _;
	function r(e) {
		var t = this;
		this.next = null, this.entry = null, this.finish = function() {
			oe(t, e);
		};
	}
	var i = !process.browser && ["v0.10", "v0.9."].indexOf(process.version.slice(0, 5)) > -1 ? setImmediate : n.nextTick, a;
	_.WritableState = h;
	var o = Object.create(w());
	o.inherits = E();
	var s = { deprecate: k() }, c = S(), l = C().Buffer, u = (typeof global < "u" ? global : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {};
	function d(e) {
		return l.from(e);
	}
	function f(e) {
		return l.isBuffer(e) || e instanceof u;
	}
	var p = O();
	o.inherits(_, c);
	function m() {}
	function h(e, t) {
		a ||= j(), e ||= {};
		var n = t instanceof a;
		this.objectMode = !!e.objectMode, n && (this.objectMode = this.objectMode || !!e.writableObjectMode);
		var i = e.highWaterMark, o = e.writableHighWaterMark, s = this.objectMode ? 16 : 16 * 1024;
		i || i === 0 ? this.highWaterMark = i : n && (o || o === 0) ? this.highWaterMark = o : this.highWaterMark = s, this.highWaterMark = Math.floor(this.highWaterMark), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
		var c = e.decodeStrings === !1;
		this.decodeStrings = !c, this.defaultEncoding = e.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(e) {
			M(t, e);
		}, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.bufferedRequestCount = 0, this.corkedRequestsFree = new r(this);
	}
	h.prototype.getBuffer = function() {
		for (var e = this.bufferedRequest, t = []; e;) t.push(e), e = e.next;
		return t;
	}, (function() {
		try {
			Object.defineProperty(h.prototype, "buffer", { get: s.deprecate(function() {
				return this.getBuffer();
			}, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
		} catch {}
	})();
	var g;
	typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (g = Function.prototype[Symbol.hasInstance], Object.defineProperty(_, Symbol.hasInstance, { value: function(e) {
		return g.call(this, e) ? !0 : this === _ ? e && e._writableState instanceof h : !1;
	} })) : g = function(e) {
		return e instanceof this;
	};
	function _(e) {
		if (a ||= j(), !g.call(_, this) && !(this instanceof a)) return new _(e);
		this._writableState = new h(e, this), this.writable = !0, e && (typeof e.write == "function" && (this._write = e.write), typeof e.writev == "function" && (this._writev = e.writev), typeof e.destroy == "function" && (this._destroy = e.destroy), typeof e.final == "function" && (this._final = e.final)), c.call(this);
	}
	_.prototype.pipe = function() {
		this.emit("error", /* @__PURE__ */ Error("Cannot pipe, not readable"));
	};
	function v(e, t) {
		var r = /* @__PURE__ */ Error("write after end");
		e.emit("error", r), n.nextTick(t, r);
	}
	function ee(e, t, r, i) {
		var a = !0, o = !1;
		return r === null ? o = /* @__PURE__ */ TypeError("May not write null values to stream") : typeof r != "string" && r !== void 0 && !t.objectMode && (o = /* @__PURE__ */ TypeError("Invalid non-string/buffer chunk")), o && (e.emit("error", o), n.nextTick(i, o), a = !1), a;
	}
	_.prototype.write = function(e, t, n) {
		var r = this._writableState, i = !1, a = !r.objectMode && f(e);
		return a && !l.isBuffer(e) && (e = d(e)), typeof t == "function" && (n = t, t = null), a ? t = "buffer" : t ||= r.defaultEncoding, typeof n != "function" && (n = m), r.ended ? v(this, n) : (a || ee(this, r, e, n)) && (r.pendingcb++, i = x(this, r, a, e, t, n)), i;
	}, _.prototype.cork = function() {
		var e = this._writableState;
		e.corked++;
	}, _.prototype.uncork = function() {
		var e = this._writableState;
		e.corked && (e.corked--, !e.writing && !e.corked && !e.bufferProcessing && e.bufferedRequest && ne(this, e));
	}, _.prototype.setDefaultEncoding = function(e) {
		if (typeof e == "string" && (e = e.toLowerCase()), !([
			"hex",
			"utf8",
			"utf-8",
			"ascii",
			"binary",
			"base64",
			"ucs2",
			"ucs-2",
			"utf16le",
			"utf-16le",
			"raw"
		].indexOf((e + "").toLowerCase()) > -1)) throw TypeError("Unknown encoding: " + e);
		return this._writableState.defaultEncoding = e, this;
	};
	function y(e, t, n) {
		return !e.objectMode && e.decodeStrings !== !1 && typeof t == "string" && (t = l.from(t, n)), t;
	}
	Object.defineProperty(_.prototype, "writableHighWaterMark", {
		enumerable: !1,
		get: function() {
			return this._writableState.highWaterMark;
		}
	});
	function x(e, t, n, r, i, a) {
		if (!n) {
			var o = y(t, r, i);
			r !== o && (n = !0, i = "buffer", r = o);
		}
		var s = t.objectMode ? 1 : r.length;
		t.length += s;
		var c = t.length < t.highWaterMark;
		if (c || (t.needDrain = !0), t.writing || t.corked) {
			var l = t.lastBufferedRequest;
			t.lastBufferedRequest = {
				chunk: r,
				encoding: i,
				isBuf: n,
				callback: a,
				next: null
			}, l ? l.next = t.lastBufferedRequest : t.bufferedRequest = t.lastBufferedRequest, t.bufferedRequestCount += 1;
		} else T(e, t, !1, s, r, i, a);
		return c;
	}
	function T(e, t, n, r, i, a, o) {
		t.writelen = r, t.writecb = o, t.writing = !0, t.sync = !0, n ? e._writev(i, t.onwrite) : e._write(i, a, t.onwrite), t.sync = !1;
	}
	function D(e, t, r, i, a) {
		--t.pendingcb, r ? (n.nextTick(a, i), n.nextTick(F, e, t), e._writableState.errorEmitted = !0, e.emit("error", i)) : (a(i), e._writableState.errorEmitted = !0, e.emit("error", i), F(e, t));
	}
	function A(e) {
		e.writing = !1, e.writecb = null, e.length -= e.writelen, e.writelen = 0;
	}
	function M(e, t) {
		var n = e._writableState, r = n.sync, a = n.writecb;
		if (A(n), t) D(e, n, r, t, a);
		else {
			var o = re(n);
			!o && !n.corked && !n.bufferProcessing && n.bufferedRequest && ne(e, n), r ? i(N, e, n, o, a) : N(e, n, o, a);
		}
	}
	function N(e, t, n, r) {
		n || te(e, t), t.pendingcb--, r(), F(e, t);
	}
	function te(e, t) {
		t.length === 0 && t.needDrain && (t.needDrain = !1, e.emit("drain"));
	}
	function ne(e, t) {
		t.bufferProcessing = !0;
		var n = t.bufferedRequest;
		if (e._writev && n && n.next) {
			var i = t.bufferedRequestCount, a = Array(i), o = t.corkedRequestsFree;
			o.entry = n;
			for (var s = 0, c = !0; n;) a[s] = n, n.isBuf || (c = !1), n = n.next, s += 1;
			a.allBuffers = c, T(e, t, !0, t.length, a, "", o.finish), t.pendingcb++, t.lastBufferedRequest = null, o.next ? (t.corkedRequestsFree = o.next, o.next = null) : t.corkedRequestsFree = new r(t), t.bufferedRequestCount = 0;
		} else {
			for (; n;) {
				var l = n.chunk, u = n.encoding, d = n.callback;
				if (T(e, t, !1, t.objectMode ? 1 : l.length, l, u, d), n = n.next, t.bufferedRequestCount--, t.writing) break;
			}
			n === null && (t.lastBufferedRequest = null);
		}
		t.bufferedRequest = n, t.bufferProcessing = !1;
	}
	_.prototype._write = function(e, t, n) {
		n(/* @__PURE__ */ Error("_write() is not implemented"));
	}, _.prototype._writev = null, _.prototype.end = function(e, t, n) {
		var r = this._writableState;
		typeof e == "function" ? (n = e, e = null, t = null) : typeof t == "function" && (n = t, t = null), e != null && this.write(e, t), r.corked && (r.corked = 1, this.uncork()), r.ending || ae(this, r, n);
	};
	function re(e) {
		return e.ending && e.length === 0 && e.bufferedRequest === null && !e.finished && !e.writing;
	}
	function P(e, t) {
		e._final(function(n) {
			t.pendingcb--, n && e.emit("error", n), t.prefinished = !0, e.emit("prefinish"), F(e, t);
		});
	}
	function ie(e, t) {
		!t.prefinished && !t.finalCalled && (typeof e._final == "function" ? (t.pendingcb++, t.finalCalled = !0, n.nextTick(P, e, t)) : (t.prefinished = !0, e.emit("prefinish")));
	}
	function F(e, t) {
		var n = re(t);
		return n && (ie(e, t), t.pendingcb === 0 && (t.finished = !0, e.emit("finish"))), n;
	}
	function ae(e, t, r) {
		t.ending = !0, F(e, t), r && (t.finished ? n.nextTick(r) : e.once("finish", r)), t.ended = !0, e.writable = !1;
	}
	function oe(e, t, n) {
		var r = e.entry;
		for (e.entry = null; r;) {
			var i = r.callback;
			t.pendingcb--, i(n), r = r.next;
		}
		t.corkedRequestsFree.next = e;
	}
	Object.defineProperty(_.prototype, "destroyed", {
		get: function() {
			return this._writableState === void 0 ? !1 : this._writableState.destroyed;
		},
		set: function(e) {
			this._writableState && (this._writableState.destroyed = e);
		}
	}), _.prototype.destroy = p.destroy, _.prototype._undestroy = p.undestroy, _.prototype._destroy = function(e, t) {
		this.end(), t(e);
	};
})), j = /* @__PURE__ */ _(((e, t) => {
	var n = b(), r = Object.keys || function(e) {
		var t = [];
		for (var n in e) t.push(n);
		return t;
	};
	t.exports = u;
	var i = Object.create(w());
	i.inherits = E();
	var a = N(), o = A();
	i.inherits(u, a);
	for (var s = r(o.prototype), c = 0; c < s.length; c++) {
		var l = s[c];
		u.prototype[l] || (u.prototype[l] = o.prototype[l]);
	}
	function u(e) {
		if (!(this instanceof u)) return new u(e);
		a.call(this, e), o.call(this, e), e && e.readable === !1 && (this.readable = !1), e && e.writable === !1 && (this.writable = !1), this.allowHalfOpen = !0, e && e.allowHalfOpen === !1 && (this.allowHalfOpen = !1), this.once("end", d);
	}
	Object.defineProperty(u.prototype, "writableHighWaterMark", {
		enumerable: !1,
		get: function() {
			return this._writableState.highWaterMark;
		}
	});
	function d() {
		this.allowHalfOpen || this._writableState.ended || n.nextTick(f, this);
	}
	function f(e) {
		e.end();
	}
	Object.defineProperty(u.prototype, "destroyed", {
		get: function() {
			return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
		},
		set: function(e) {
			this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = e, this._writableState.destroyed = e);
		}
	}), u.prototype._destroy = function(e, t) {
		this.push(null), this.end(), n.nextTick(t, e);
	};
})), M = /* @__PURE__ */ _(((e) => {
	var t = C().Buffer, n = t.isEncoding || function(e) {
		switch (e = "" + e, e && e.toLowerCase()) {
			case "hex":
			case "utf8":
			case "utf-8":
			case "ascii":
			case "binary":
			case "base64":
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le":
			case "raw": return !0;
			default: return !1;
		}
	};
	function r(e) {
		if (!e) return "utf8";
		for (var t;;) switch (e) {
			case "utf8":
			case "utf-8": return "utf8";
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return "utf16le";
			case "latin1":
			case "binary": return "latin1";
			case "base64":
			case "ascii":
			case "hex": return e;
			default:
				if (t) return;
				e = ("" + e).toLowerCase(), t = !0;
		}
	}
	function i(e) {
		var i = r(e);
		if (typeof i != "string" && (t.isEncoding === n || !n(e))) throw Error("Unknown encoding: " + e);
		return i || e;
	}
	e.StringDecoder = a;
	function a(e) {
		this.encoding = i(e);
		var n;
		switch (this.encoding) {
			case "utf16le":
				this.text = f, this.end = p, n = 4;
				break;
			case "utf8":
				this.fillLast = l, n = 4;
				break;
			case "base64":
				this.text = m, this.end = h, n = 3;
				break;
			default:
				this.write = g, this.end = _;
				return;
		}
		this.lastNeed = 0, this.lastTotal = 0, this.lastChar = t.allocUnsafe(n);
	}
	a.prototype.write = function(e) {
		if (e.length === 0) return "";
		var t, n;
		if (this.lastNeed) {
			if (t = this.fillLast(e), t === void 0) return "";
			n = this.lastNeed, this.lastNeed = 0;
		} else n = 0;
		return n < e.length ? t ? t + this.text(e, n) : this.text(e, n) : t || "";
	}, a.prototype.end = d, a.prototype.text = u, a.prototype.fillLast = function(e) {
		if (this.lastNeed <= e.length) return e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
		e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e.length), this.lastNeed -= e.length;
	};
	function o(e) {
		return e <= 127 ? 0 : e >> 5 == 6 ? 2 : e >> 4 == 14 ? 3 : e >> 3 == 30 ? 4 : e >> 6 == 2 ? -1 : -2;
	}
	function s(e, t, n) {
		var r = t.length - 1;
		if (r < n) return 0;
		var i = o(t[r]);
		return i >= 0 ? (i > 0 && (e.lastNeed = i - 1), i) : --r < n || i === -2 ? 0 : (i = o(t[r]), i >= 0 ? (i > 0 && (e.lastNeed = i - 2), i) : --r < n || i === -2 ? 0 : (i = o(t[r]), i >= 0 ? (i > 0 && (i === 2 ? i = 0 : e.lastNeed = i - 3), i) : 0));
	}
	function c(e, t, n) {
		if ((t[0] & 192) != 128) return e.lastNeed = 0, "�";
		if (e.lastNeed > 1 && t.length > 1) {
			if ((t[1] & 192) != 128) return e.lastNeed = 1, "�";
			if (e.lastNeed > 2 && t.length > 2 && (t[2] & 192) != 128) return e.lastNeed = 2, "�";
		}
	}
	function l(e) {
		var t = this.lastTotal - this.lastNeed, n = c(this, e, t);
		if (n !== void 0) return n;
		if (this.lastNeed <= e.length) return e.copy(this.lastChar, t, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
		e.copy(this.lastChar, t, 0, e.length), this.lastNeed -= e.length;
	}
	function u(e, t) {
		var n = s(this, e, t);
		if (!this.lastNeed) return e.toString("utf8", t);
		this.lastTotal = n;
		var r = e.length - (n - this.lastNeed);
		return e.copy(this.lastChar, 0, r), e.toString("utf8", t, r);
	}
	function d(e) {
		var t = e && e.length ? this.write(e) : "";
		return this.lastNeed ? t + "�" : t;
	}
	function f(e, t) {
		if ((e.length - t) % 2 == 0) {
			var n = e.toString("utf16le", t);
			if (n) {
				var r = n.charCodeAt(n.length - 1);
				if (r >= 55296 && r <= 56319) return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = e[e.length - 2], this.lastChar[1] = e[e.length - 1], n.slice(0, -1);
			}
			return n;
		}
		return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = e[e.length - 1], e.toString("utf16le", t, e.length - 1);
	}
	function p(e) {
		var t = e && e.length ? this.write(e) : "";
		if (this.lastNeed) {
			var n = this.lastTotal - this.lastNeed;
			return t + this.lastChar.toString("utf16le", 0, n);
		}
		return t;
	}
	function m(e, t) {
		var n = (e.length - t) % 3;
		return n === 0 ? e.toString("base64", t) : (this.lastNeed = 3 - n, this.lastTotal = 3, n === 1 ? this.lastChar[0] = e[e.length - 1] : (this.lastChar[0] = e[e.length - 2], this.lastChar[1] = e[e.length - 1]), e.toString("base64", t, e.length - n));
	}
	function h(e) {
		var t = e && e.length ? this.write(e) : "";
		return this.lastNeed ? t + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : t;
	}
	function g(e) {
		return e.toString(this.encoding);
	}
	function _(e) {
		return e && e.length ? this.write(e) : "";
	}
})), N = /* @__PURE__ */ _(((e, t) => {
	var n = b();
	t.exports = T;
	var r = x(), i;
	T.ReadableState = ee, y("events").EventEmitter;
	var a = function(e, t) {
		return e.listeners(t).length;
	}, o = S(), s = C().Buffer, c = (typeof global < "u" ? global : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {};
	function l(e) {
		return s.from(e);
	}
	function u(e) {
		return s.isBuffer(e) || e instanceof c;
	}
	var d = Object.create(w());
	d.inherits = E();
	var f = y("util"), p = void 0;
	p = f && f.debuglog ? f.debuglog("stream") : function() {};
	var m = D(), h = O(), g;
	d.inherits(T, o);
	var _ = [
		"error",
		"close",
		"destroy",
		"pause",
		"resume"
	];
	function v(e, t, n) {
		if (typeof e.prependListener == "function") return e.prependListener(t, n);
		!e._events || !e._events[t] ? e.on(t, n) : r(e._events[t]) ? e._events[t].unshift(n) : e._events[t] = [n, e._events[t]];
	}
	function ee(e, t) {
		i ||= j(), e ||= {};
		var n = t instanceof i;
		this.objectMode = !!e.objectMode, n && (this.objectMode = this.objectMode || !!e.readableObjectMode);
		var r = e.highWaterMark, a = e.readableHighWaterMark, o = this.objectMode ? 16 : 16 * 1024;
		r || r === 0 ? this.highWaterMark = r : n && (a || a === 0) ? this.highWaterMark = a : this.highWaterMark = o, this.highWaterMark = Math.floor(this.highWaterMark), this.buffer = new m(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.destroyed = !1, this.defaultEncoding = e.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, e.encoding && (g ||= M().StringDecoder, this.decoder = new g(e.encoding), this.encoding = e.encoding);
	}
	function T(e) {
		if (i ||= j(), !(this instanceof T)) return new T(e);
		this._readableState = new ee(e, this), this.readable = !0, e && (typeof e.read == "function" && (this._read = e.read), typeof e.destroy == "function" && (this._destroy = e.destroy)), o.call(this);
	}
	Object.defineProperty(T.prototype, "destroyed", {
		get: function() {
			return this._readableState === void 0 ? !1 : this._readableState.destroyed;
		},
		set: function(e) {
			this._readableState && (this._readableState.destroyed = e);
		}
	}), T.prototype.destroy = h.destroy, T.prototype._undestroy = h.undestroy, T.prototype._destroy = function(e, t) {
		this.push(null), t(e);
	}, T.prototype.push = function(e, t) {
		var n = this._readableState, r;
		return n.objectMode ? r = !0 : typeof e == "string" && (t ||= n.defaultEncoding, t !== n.encoding && (e = s.from(e, t), t = ""), r = !0), k(this, e, t, !1, r);
	}, T.prototype.unshift = function(e) {
		return k(this, e, null, !0, !1);
	};
	function k(e, t, n, r, i) {
		var a = e._readableState;
		if (t === null) a.reading = !1, ie(e, a);
		else {
			var o;
			i || (o = N(a, t)), o ? e.emit("error", o) : a.objectMode || t && t.length > 0 ? (typeof t != "string" && !a.objectMode && Object.getPrototypeOf(t) !== s.prototype && (t = l(t)), r ? a.endEmitted ? e.emit("error", /* @__PURE__ */ Error("stream.unshift() after end event")) : A(e, a, t, !0) : a.ended ? e.emit("error", /* @__PURE__ */ Error("stream.push() after EOF")) : (a.reading = !1, a.decoder && !n ? (t = a.decoder.write(t), a.objectMode || t.length !== 0 ? A(e, a, t, !1) : oe(e, a)) : A(e, a, t, !1))) : r || (a.reading = !1);
		}
		return te(a);
	}
	function A(e, t, n, r) {
		t.flowing && t.length === 0 && !t.sync ? (e.emit("data", n), e.read(0)) : (t.length += t.objectMode ? 1 : n.length, r ? t.buffer.unshift(n) : t.buffer.push(n), t.needReadable && F(e)), oe(e, t);
	}
	function N(e, t) {
		var n;
		return !u(t) && typeof t != "string" && t !== void 0 && !e.objectMode && (n = /* @__PURE__ */ TypeError("Invalid non-string/buffer chunk")), n;
	}
	function te(e) {
		return !e.ended && (e.needReadable || e.length < e.highWaterMark || e.length === 0);
	}
	T.prototype.isPaused = function() {
		return this._readableState.flowing === !1;
	}, T.prototype.setEncoding = function(e) {
		return g ||= M().StringDecoder, this._readableState.decoder = new g(e), this._readableState.encoding = e, this;
	};
	var ne = 8388608;
	function re(e) {
		return e >= ne ? e = ne : (e--, e |= e >>> 1, e |= e >>> 2, e |= e >>> 4, e |= e >>> 8, e |= e >>> 16, e++), e;
	}
	function P(e, t) {
		return e <= 0 || t.length === 0 && t.ended ? 0 : t.objectMode ? 1 : e === e ? (e > t.highWaterMark && (t.highWaterMark = re(e)), e <= t.length ? e : t.ended ? t.length : (t.needReadable = !0, 0)) : t.flowing && t.length ? t.buffer.head.data.length : t.length;
	}
	T.prototype.read = function(e) {
		p("read", e), e = parseInt(e, 10);
		var t = this._readableState, n = e;
		if (e !== 0 && (t.emittedReadable = !1), e === 0 && t.needReadable && (t.length >= t.highWaterMark || t.ended)) return p("read: emitReadable", t.length, t.ended), t.length === 0 && t.ended ? H(this) : F(this), null;
		if (e = P(e, t), e === 0 && t.ended) return t.length === 0 && H(this), null;
		var r = t.needReadable;
		p("need readable", r), (t.length === 0 || t.length - e < t.highWaterMark) && (r = !0, p("length less than watermark", r)), t.ended || t.reading ? (r = !1, p("reading or ended", r)) : r && (p("do read"), t.reading = !0, t.sync = !0, t.length === 0 && (t.needReadable = !0), this._read(t.highWaterMark), t.sync = !1, t.reading || (e = P(n, t)));
		var i = e > 0 ? B(e, t) : null;
		return i === null ? (t.needReadable = !0, e = 0) : t.length -= e, t.length === 0 && (t.ended || (t.needReadable = !0), n !== e && t.ended && H(this)), i !== null && this.emit("data", i), i;
	};
	function ie(e, t) {
		if (!t.ended) {
			if (t.decoder) {
				var n = t.decoder.end();
				n && n.length && (t.buffer.push(n), t.length += t.objectMode ? 1 : n.length);
			}
			t.ended = !0, F(e);
		}
	}
	function F(e) {
		var t = e._readableState;
		t.needReadable = !1, t.emittedReadable || (p("emitReadable", t.flowing), t.emittedReadable = !0, t.sync ? n.nextTick(ae, e) : ae(e));
	}
	function ae(e) {
		p("emit readable"), e.emit("readable"), ce(e);
	}
	function oe(e, t) {
		t.readingMore || (t.readingMore = !0, n.nextTick(I, e, t));
	}
	function I(e, t) {
		for (var n = t.length; !t.reading && !t.flowing && !t.ended && t.length < t.highWaterMark && (p("maybeReadMore read 0"), e.read(0), n !== t.length);) n = t.length;
		t.readingMore = !1;
	}
	T.prototype._read = function(e) {
		this.emit("error", /* @__PURE__ */ Error("_read() is not implemented"));
	}, T.prototype.pipe = function(e, t) {
		var r = this, i = this._readableState;
		switch (i.pipesCount) {
			case 0:
				i.pipes = e;
				break;
			case 1:
				i.pipes = [i.pipes, e];
				break;
			default:
				i.pipes.push(e);
				break;
		}
		i.pipesCount += 1, p("pipe count=%d opts=%j", i.pipesCount, t);
		var o = (!t || t.end !== !1) && e !== process.stdout && e !== process.stderr ? c : ee;
		i.endEmitted ? n.nextTick(o) : r.once("end", o), e.on("unpipe", s);
		function s(e, t) {
			p("onunpipe"), e === r && t && t.hasUnpiped === !1 && (t.hasUnpiped = !0, d());
		}
		function c() {
			p("onend"), e.end();
		}
		var l = L(r);
		e.on("drain", l);
		var u = !1;
		function d() {
			p("cleanup"), e.removeListener("close", g), e.removeListener("finish", _), e.removeListener("drain", l), e.removeListener("error", h), e.removeListener("unpipe", s), r.removeListener("end", c), r.removeListener("end", ee), r.removeListener("data", m), u = !0, i.awaitDrain && (!e._writableState || e._writableState.needDrain) && l();
		}
		var f = !1;
		r.on("data", m);
		function m(t) {
			p("ondata"), f = !1, !1 === e.write(t) && !f && ((i.pipesCount === 1 && i.pipes === e || i.pipesCount > 1 && de(i.pipes, e) !== -1) && !u && (p("false write response, pause", i.awaitDrain), i.awaitDrain++, f = !0), r.pause());
		}
		function h(t) {
			p("onerror", t), ee(), e.removeListener("error", h), a(e, "error") === 0 && e.emit("error", t);
		}
		v(e, "error", h);
		function g() {
			e.removeListener("finish", _), ee();
		}
		e.once("close", g);
		function _() {
			p("onfinish"), e.removeListener("close", g), ee();
		}
		e.once("finish", _);
		function ee() {
			p("unpipe"), r.unpipe(e);
		}
		return e.emit("pipe", r), i.flowing || (p("pipe resume"), r.resume()), e;
	};
	function L(e) {
		return function() {
			var t = e._readableState;
			p("pipeOnDrain", t.awaitDrain), t.awaitDrain && t.awaitDrain--, t.awaitDrain === 0 && a(e, "data") && (t.flowing = !0, ce(e));
		};
	}
	T.prototype.unpipe = function(e) {
		var t = this._readableState, n = { hasUnpiped: !1 };
		if (t.pipesCount === 0) return this;
		if (t.pipesCount === 1) return e && e !== t.pipes ? this : (e ||= t.pipes, t.pipes = null, t.pipesCount = 0, t.flowing = !1, e && e.emit("unpipe", this, n), this);
		if (!e) {
			var r = t.pipes, i = t.pipesCount;
			t.pipes = null, t.pipesCount = 0, t.flowing = !1;
			for (var a = 0; a < i; a++) r[a].emit("unpipe", this, { hasUnpiped: !1 });
			return this;
		}
		var o = de(t.pipes, e);
		return o === -1 ? this : (t.pipes.splice(o, 1), --t.pipesCount, t.pipesCount === 1 && (t.pipes = t.pipes[0]), e.emit("unpipe", this, n), this);
	}, T.prototype.on = function(e, t) {
		var r = o.prototype.on.call(this, e, t);
		if (e === "data") this._readableState.flowing !== !1 && this.resume();
		else if (e === "readable") {
			var i = this._readableState;
			!i.endEmitted && !i.readableListening && (i.readableListening = i.needReadable = !0, i.emittedReadable = !1, i.reading ? i.length && F(this) : n.nextTick(R, this));
		}
		return r;
	}, T.prototype.addListener = T.prototype.on;
	function R(e) {
		p("readable nexttick read 0"), e.read(0);
	}
	T.prototype.resume = function() {
		var e = this._readableState;
		return e.flowing || (p("resume"), e.flowing = !0, z(this, e)), this;
	};
	function z(e, t) {
		t.resumeScheduled || (t.resumeScheduled = !0, n.nextTick(se, e, t));
	}
	function se(e, t) {
		t.reading || (p("resume read 0"), e.read(0)), t.resumeScheduled = !1, t.awaitDrain = 0, e.emit("resume"), ce(e), t.flowing && !t.reading && e.read(0);
	}
	T.prototype.pause = function() {
		return p("call pause flowing=%j", this._readableState.flowing), !1 !== this._readableState.flowing && (p("pause"), this._readableState.flowing = !1, this.emit("pause")), this;
	};
	function ce(e) {
		var t = e._readableState;
		for (p("flow", t.flowing); t.flowing && e.read() !== null;);
	}
	T.prototype.wrap = function(e) {
		var t = this, n = this._readableState, r = !1;
		for (var i in e.on("end", function() {
			if (p("wrapped end"), n.decoder && !n.ended) {
				var e = n.decoder.end();
				e && e.length && t.push(e);
			}
			t.push(null);
		}), e.on("data", function(i) {
			p("wrapped data"), n.decoder && (i = n.decoder.write(i)), !(n.objectMode && i == null) && (!n.objectMode && (!i || !i.length) || t.push(i) || (r = !0, e.pause()));
		}), e) this[i] === void 0 && typeof e[i] == "function" && (this[i] = function(t) {
			return function() {
				return e[t].apply(e, arguments);
			};
		}(i));
		for (var a = 0; a < _.length; a++) e.on(_[a], this.emit.bind(this, _[a]));
		return this._read = function(t) {
			p("wrapped _read", t), r && (r = !1, e.resume());
		}, this;
	}, Object.defineProperty(T.prototype, "readableHighWaterMark", {
		enumerable: !1,
		get: function() {
			return this._readableState.highWaterMark;
		}
	}), T._fromList = B;
	function B(e, t) {
		if (t.length === 0) return null;
		var n;
		return t.objectMode ? n = t.buffer.shift() : !e || e >= t.length ? (n = t.decoder ? t.buffer.join("") : t.buffer.length === 1 ? t.buffer.head.data : t.buffer.concat(t.length), t.buffer.clear()) : n = le(e, t.buffer, t.decoder), n;
	}
	function le(e, t, n) {
		var r;
		return e < t.head.data.length ? (r = t.head.data.slice(0, e), t.head.data = t.head.data.slice(e)) : r = e === t.head.data.length ? t.shift() : n ? ue(e, t) : V(e, t), r;
	}
	function ue(e, t) {
		var n = t.head, r = 1, i = n.data;
		for (e -= i.length; n = n.next;) {
			var a = n.data, o = e > a.length ? a.length : e;
			if (o === a.length ? i += a : i += a.slice(0, e), e -= o, e === 0) {
				o === a.length ? (++r, n.next ? t.head = n.next : t.head = t.tail = null) : (t.head = n, n.data = a.slice(o));
				break;
			}
			++r;
		}
		return t.length -= r, i;
	}
	function V(e, t) {
		var n = s.allocUnsafe(e), r = t.head, i = 1;
		for (r.data.copy(n), e -= r.data.length; r = r.next;) {
			var a = r.data, o = e > a.length ? a.length : e;
			if (a.copy(n, n.length - e, 0, o), e -= o, e === 0) {
				o === a.length ? (++i, r.next ? t.head = r.next : t.head = t.tail = null) : (t.head = r, r.data = a.slice(o));
				break;
			}
			++i;
		}
		return t.length -= i, n;
	}
	function H(e) {
		var t = e._readableState;
		if (t.length > 0) throw Error("\"endReadable()\" called on non-empty stream");
		t.endEmitted || (t.ended = !0, n.nextTick(U, t, e));
	}
	function U(e, t) {
		!e.endEmitted && e.length === 0 && (e.endEmitted = !0, t.readable = !1, t.emit("end"));
	}
	function de(e, t) {
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
})), te = /* @__PURE__ */ _(((e, t) => {
	t.exports = a;
	var n = j(), r = Object.create(w());
	r.inherits = E(), r.inherits(a, n);
	function i(e, t) {
		var n = this._transformState;
		n.transforming = !1;
		var r = n.writecb;
		if (!r) return this.emit("error", /* @__PURE__ */ Error("write callback called multiple times"));
		n.writechunk = null, n.writecb = null, t != null && this.push(t), r(e);
		var i = this._readableState;
		i.reading = !1, (i.needReadable || i.length < i.highWaterMark) && this._read(i.highWaterMark);
	}
	function a(e) {
		if (!(this instanceof a)) return new a(e);
		n.call(this, e), this._transformState = {
			afterTransform: i.bind(this),
			needTransform: !1,
			transforming: !1,
			writecb: null,
			writechunk: null,
			writeencoding: null
		}, this._readableState.needReadable = !0, this._readableState.sync = !1, e && (typeof e.transform == "function" && (this._transform = e.transform), typeof e.flush == "function" && (this._flush = e.flush)), this.on("prefinish", o);
	}
	function o() {
		var e = this;
		typeof this._flush == "function" ? this._flush(function(t, n) {
			s(e, t, n);
		}) : s(this, null, null);
	}
	a.prototype.push = function(e, t) {
		return this._transformState.needTransform = !1, n.prototype.push.call(this, e, t);
	}, a.prototype._transform = function(e, t, n) {
		throw Error("_transform() is not implemented");
	}, a.prototype._write = function(e, t, n) {
		var r = this._transformState;
		if (r.writecb = n, r.writechunk = e, r.writeencoding = t, !r.transforming) {
			var i = this._readableState;
			(r.needTransform || i.needReadable || i.length < i.highWaterMark) && this._read(i.highWaterMark);
		}
	}, a.prototype._read = function(e) {
		var t = this._transformState;
		t.writechunk !== null && t.writecb && !t.transforming ? (t.transforming = !0, this._transform(t.writechunk, t.writeencoding, t.afterTransform)) : t.needTransform = !0;
	}, a.prototype._destroy = function(e, t) {
		var r = this;
		n.prototype._destroy.call(this, e, function(e) {
			t(e), r.emit("close");
		});
	};
	function s(e, t, n) {
		if (t) return e.emit("error", t);
		if (n != null && e.push(n), e._writableState.length) throw Error("Calling transform done when ws.length != 0");
		if (e._transformState.transforming) throw Error("Calling transform done when still transforming");
		return e.push(null);
	}
})), ne = /* @__PURE__ */ _(((e, t) => {
	t.exports = i;
	var n = te(), r = Object.create(w());
	r.inherits = E(), r.inherits(i, n);
	function i(e) {
		if (!(this instanceof i)) return new i(e);
		n.call(this, e);
	}
	i.prototype._transform = function(e, t, n) {
		n(null, e);
	};
})), re = /* @__PURE__ */ _(((e, t) => {
	var n = y("stream");
	process.env.READABLE_STREAM === "disable" && n ? (t.exports = n, e = t.exports = n.Readable, e.Readable = n.Readable, e.Writable = n.Writable, e.Duplex = n.Duplex, e.Transform = n.Transform, e.PassThrough = n.PassThrough, e.Stream = n) : (e = t.exports = N(), e.Stream = n || e, e.Readable = e, e.Writable = A(), e.Duplex = j(), e.Transform = te(), e.PassThrough = ne());
})), P = /* @__PURE__ */ _(((e) => {
	if (e.base64 = !0, e.array = !0, e.string = !0, e.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", e.nodebuffer = typeof Buffer < "u", e.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") e.blob = !1;
	else {
		var t = /* @__PURE__ */ new ArrayBuffer(0);
		try {
			e.blob = new Blob([t], { type: "application/zip" }).size === 0;
		} catch {
			try {
				var n = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
				n.append(t), e.blob = n.getBlob("application/zip").size === 0;
			} catch {
				e.blob = !1;
			}
		}
	}
	try {
		e.nodestream = !!re().Readable;
	} catch {
		e.nodestream = !1;
	}
})), ie = /* @__PURE__ */ _(((e) => {
	var t = R(), n = P(), r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
	e.encode = function(e) {
		for (var n = [], i, a, o, s, c, l, u, d = 0, f = e.length, p = f, m = t.getTypeOf(e) !== "string"; d < e.length;) p = f - d, m ? (i = e[d++], a = d < f ? e[d++] : 0, o = d < f ? e[d++] : 0) : (i = e.charCodeAt(d++), a = d < f ? e.charCodeAt(d++) : 0, o = d < f ? e.charCodeAt(d++) : 0), s = i >> 2, c = (i & 3) << 4 | a >> 4, l = p > 1 ? (a & 15) << 2 | o >> 6 : 64, u = p > 2 ? o & 63 : 64, n.push(r.charAt(s) + r.charAt(c) + r.charAt(l) + r.charAt(u));
		return n.join("");
	}, e.decode = function(e) {
		var t, i, a, o, s, c, l, u = 0, d = 0, f = "data:";
		if (e.substr(0, f.length) === f) throw Error("Invalid base64 input, it looks like a data url.");
		e = e.replace(/[^A-Za-z0-9+/=]/g, "");
		var p = e.length * 3 / 4;
		if (e.charAt(e.length - 1) === r.charAt(64) && p--, e.charAt(e.length - 2) === r.charAt(64) && p--, p % 1 != 0) throw Error("Invalid base64 input, bad content length.");
		for (var m = n.uint8array ? new Uint8Array(p | 0) : Array(p | 0); u < e.length;) o = r.indexOf(e.charAt(u++)), s = r.indexOf(e.charAt(u++)), c = r.indexOf(e.charAt(u++)), l = r.indexOf(e.charAt(u++)), t = o << 2 | s >> 4, i = (s & 15) << 4 | c >> 2, a = (c & 3) << 6 | l, m[d++] = t, c !== 64 && (m[d++] = i), l !== 64 && (m[d++] = a);
		return m;
	};
})), F = /* @__PURE__ */ _(((e, t) => {
	t.exports = {
		isNode: typeof Buffer < "u",
		newBufferFrom: function(e, t) {
			if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e, t);
			if (typeof e == "number") throw Error("The \"data\" argument must not be a number");
			return new Buffer(e, t);
		},
		allocBuffer: function(e) {
			if (Buffer.alloc) return Buffer.alloc(e);
			var t = new Buffer(e);
			return t.fill(0), t;
		},
		isBuffer: function(e) {
			return Buffer.isBuffer(e);
		},
		isStream: function(e) {
			return e && typeof e.on == "function" && typeof e.pause == "function" && typeof e.resume == "function";
		}
	};
})), ae = /* @__PURE__ */ _(((e, t) => {
	var n = global.MutationObserver || global.WebKitMutationObserver, r;
	if (process.browser) if (n) {
		var i = 0, a = new n(u), o = global.document.createTextNode("");
		a.observe(o, { characterData: !0 }), r = function() {
			o.data = i = ++i % 2;
		};
	} else if (!global.setImmediate && global.MessageChannel !== void 0) {
		var s = new global.MessageChannel();
		s.port1.onmessage = u, r = function() {
			s.port2.postMessage(0);
		};
	} else r = "document" in global && "onreadystatechange" in global.document.createElement("script") ? function() {
		var e = global.document.createElement("script");
		e.onreadystatechange = function() {
			u(), e.onreadystatechange = null, e.parentNode.removeChild(e), e = null;
		}, global.document.documentElement.appendChild(e);
	} : function() {
		setTimeout(u, 0);
	};
	else r = function() {
		process.nextTick(u);
	};
	var c, l = [];
	function u() {
		c = !0;
		for (var e, t, n = l.length; n;) {
			for (t = l, l = [], e = -1; ++e < n;) t[e]();
			n = l.length;
		}
		c = !1;
	}
	t.exports = d;
	function d(e) {
		l.push(e) === 1 && !c && r();
	}
})), oe = /* @__PURE__ */ _(((e, t) => {
	var n = ae();
	/* istanbul ignore next */
	function r() {}
	var i = {}, a = ["REJECTED"], o = ["FULFILLED"], s = ["PENDING"];
	/* istanbul ignore else */
	if (!process.browser) var c = ["UNHANDLED"];
	t.exports = l;
	function l(e) {
		if (typeof e != "function") throw TypeError("resolver must be a function");
		this.state = s, this.queue = [], this.outcome = void 0, process.browser || (this.handled = c), e !== r && p(this, e);
	}
	l.prototype.finally = function(e) {
		if (typeof e != "function") return this;
		var t = this.constructor;
		return this.then(n, r);
		function n(n) {
			function r() {
				return n;
			}
			return t.resolve(e()).then(r);
		}
		function r(n) {
			function r() {
				throw n;
			}
			return t.resolve(e()).then(r);
		}
	}, l.prototype.catch = function(e) {
		return this.then(null, e);
	}, l.prototype.then = function(e, t) {
		if (typeof e != "function" && this.state === o || typeof t != "function" && this.state === a) return this;
		var n = new this.constructor(r);
		return process.browser || this.handled === c && (this.handled = null), this.state === s ? this.queue.push(new u(n, e, t)) : d(n, this.state === o ? e : t, this.outcome), n;
	};
	function u(e, t, n) {
		this.promise = e, typeof t == "function" && (this.onFulfilled = t, this.callFulfilled = this.otherCallFulfilled), typeof n == "function" && (this.onRejected = n, this.callRejected = this.otherCallRejected);
	}
	u.prototype.callFulfilled = function(e) {
		i.resolve(this.promise, e);
	}, u.prototype.otherCallFulfilled = function(e) {
		d(this.promise, this.onFulfilled, e);
	}, u.prototype.callRejected = function(e) {
		i.reject(this.promise, e);
	}, u.prototype.otherCallRejected = function(e) {
		d(this.promise, this.onRejected, e);
	};
	function d(e, t, r) {
		n(function() {
			var n;
			try {
				n = t(r);
			} catch (t) {
				return i.reject(e, t);
			}
			n === e ? i.reject(e, /* @__PURE__ */ TypeError("Cannot resolve promise with itself")) : i.resolve(e, n);
		});
	}
	i.resolve = function(e, t) {
		var n = m(f, t);
		if (n.status === "error") return i.reject(e, n.value);
		var r = n.value;
		if (r) p(e, r);
		else {
			e.state = o, e.outcome = t;
			for (var a = -1, s = e.queue.length; ++a < s;) e.queue[a].callFulfilled(t);
		}
		return e;
	}, i.reject = function(e, t) {
		/* istanbul ignore else */
		e.state = a, e.outcome = t, process.browser || e.handled === c && n(function() {
			e.handled === c && process.emit("unhandledRejection", t, e);
		});
		for (var r = -1, i = e.queue.length; ++r < i;) e.queue[r].callRejected(t);
		return e;
	};
	function f(e) {
		var t = e && e.then;
		if (e && (typeof e == "object" || typeof e == "function") && typeof t == "function") return function() {
			t.apply(e, arguments);
		};
	}
	function p(e, t) {
		var n = !1;
		function r(t) {
			n || (n = !0, i.reject(e, t));
		}
		function a(t) {
			n || (n = !0, i.resolve(e, t));
		}
		function o() {
			t(a, r);
		}
		var s = m(o);
		s.status === "error" && r(s.value);
	}
	function m(e, t) {
		var n = {};
		try {
			n.value = e(t), n.status = "success";
		} catch (e) {
			n.status = "error", n.value = e;
		}
		return n;
	}
	l.resolve = h;
	function h(e) {
		return e instanceof this ? e : i.resolve(new this(r), e);
	}
	l.reject = g;
	function g(e) {
		var t = new this(r);
		return i.reject(t, e);
	}
	l.all = _;
	function _(e) {
		var t = this;
		if (Object.prototype.toString.call(e) !== "[object Array]") return this.reject(/* @__PURE__ */ TypeError("must be an array"));
		var n = e.length, a = !1;
		if (!n) return this.resolve([]);
		for (var o = Array(n), s = 0, c = -1, l = new this(r); ++c < n;) u(e[c], c);
		return l;
		function u(e, r) {
			t.resolve(e).then(c, function(e) {
				a || (a = !0, i.reject(l, e));
			});
			function c(e) {
				o[r] = e, ++s === n && !a && (a = !0, i.resolve(l, o));
			}
		}
	}
	l.race = v;
	function v(e) {
		var t = this;
		if (Object.prototype.toString.call(e) !== "[object Array]") return this.reject(/* @__PURE__ */ TypeError("must be an array"));
		var n = e.length, a = !1;
		if (!n) return this.resolve([]);
		for (var o = -1, s = new this(r); ++o < n;) c(e[o]);
		return s;
		function c(e) {
			t.resolve(e).then(function(e) {
				a || (a = !0, i.resolve(s, e));
			}, function(e) {
				a || (a = !0, i.reject(s, e));
			});
		}
	}
})), I = /* @__PURE__ */ _(((e, t) => {
	var n = null;
	n = typeof Promise < "u" ? Promise : oe(), t.exports = { Promise: n };
})), L = /* @__PURE__ */ _((() => {
	(function(e, t) {
		if (e.setImmediate) return;
		var n = 1, r = {}, i = !1, a = e.document, o;
		function s(e) {
			typeof e != "function" && (e = Function("" + e));
			for (var t = Array(arguments.length - 1), i = 0; i < t.length; i++) t[i] = arguments[i + 1];
			return r[n] = {
				callback: e,
				args: t
			}, o(n), n++;
		}
		function c(e) {
			delete r[e];
		}
		function l(e) {
			var n = e.callback, r = e.args;
			switch (r.length) {
				case 0:
					n();
					break;
				case 1:
					n(r[0]);
					break;
				case 2:
					n(r[0], r[1]);
					break;
				case 3:
					n(r[0], r[1], r[2]);
					break;
				default:
					n.apply(t, r);
					break;
			}
		}
		function u(e) {
			if (i) setTimeout(u, 0, e);
			else {
				var t = r[e];
				if (t) {
					i = !0;
					try {
						l(t);
					} finally {
						c(e), i = !1;
					}
				}
			}
		}
		function d() {
			o = function(e) {
				process.nextTick(function() {
					u(e);
				});
			};
		}
		function f() {
			if (e.postMessage && !e.importScripts) {
				var t = !0, n = e.onmessage;
				return e.onmessage = function() {
					t = !1;
				}, e.postMessage("", "*"), e.onmessage = n, t;
			}
		}
		function p() {
			var t = "setImmediate$" + Math.random() + "$", n = function(n) {
				n.source === e && typeof n.data == "string" && n.data.indexOf(t) === 0 && u(+n.data.slice(t.length));
			};
			e.addEventListener ? e.addEventListener("message", n, !1) : e.attachEvent("onmessage", n), o = function(n) {
				e.postMessage(t + n, "*");
			};
		}
		function m() {
			var e = new MessageChannel();
			e.port1.onmessage = function(e) {
				var t = e.data;
				u(t);
			}, o = function(t) {
				e.port2.postMessage(t);
			};
		}
		function h() {
			var e = a.documentElement;
			o = function(t) {
				var n = a.createElement("script");
				n.onreadystatechange = function() {
					u(t), n.onreadystatechange = null, e.removeChild(n), n = null;
				}, e.appendChild(n);
			};
		}
		function g() {
			o = function(e) {
				setTimeout(u, 0, e);
			};
		}
		var _ = Object.getPrototypeOf && Object.getPrototypeOf(e);
		_ = _ && _.setTimeout ? _ : e, {}.toString.call(e.process) === "[object process]" ? d() : f() ? p() : e.MessageChannel ? m() : a && "onreadystatechange" in a.createElement("script") ? h() : g(), _.setImmediate = s, _.clearImmediate = c;
	})(typeof self > "u" ? typeof global > "u" ? void 0 : global : self);
})), R = /* @__PURE__ */ _(((e) => {
	var t = P(), n = ie(), r = F(), i = I();
	L();
	function a(e) {
		var n = null;
		return n = t.uint8array ? new Uint8Array(e.length) : Array(e.length), s(e, n);
	}
	e.newBlob = function(t, n) {
		e.checkSupport("blob");
		try {
			return new Blob([t], { type: n });
		} catch {
			try {
				var r = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
				return r.append(t), r.getBlob(n);
			} catch {
				throw Error("Bug : can't construct the Blob.");
			}
		}
	};
	function o(e) {
		return e;
	}
	function s(e, t) {
		for (var n = 0; n < e.length; ++n) t[n] = e.charCodeAt(n) & 255;
		return t;
	}
	var c = {
		stringifyByChunk: function(e, t, n) {
			var r = [], i = 0, a = e.length;
			if (a <= n) return String.fromCharCode.apply(null, e);
			for (; i < a;) t === "array" || t === "nodebuffer" ? r.push(String.fromCharCode.apply(null, e.slice(i, Math.min(i + n, a)))) : r.push(String.fromCharCode.apply(null, e.subarray(i, Math.min(i + n, a)))), i += n;
			return r.join("");
		},
		stringifyByChar: function(e) {
			for (var t = "", n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
			return t;
		},
		applyCanBeUsed: {
			uint8array: (function() {
				try {
					return t.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
				} catch {
					return !1;
				}
			})(),
			nodebuffer: (function() {
				try {
					return t.nodebuffer && String.fromCharCode.apply(null, r.allocBuffer(1)).length === 1;
				} catch {
					return !1;
				}
			})()
		}
	};
	function l(t) {
		var n = 65536, r = e.getTypeOf(t), i = !0;
		if (r === "uint8array" ? i = c.applyCanBeUsed.uint8array : r === "nodebuffer" && (i = c.applyCanBeUsed.nodebuffer), i) for (; n > 1;) try {
			return c.stringifyByChunk(t, r, n);
		} catch {
			n = Math.floor(n / 2);
		}
		return c.stringifyByChar(t);
	}
	e.applyFromCharCode = l;
	function u(e, t) {
		for (var n = 0; n < e.length; n++) t[n] = e[n];
		return t;
	}
	var d = {};
	d.string = {
		string: o,
		array: function(e) {
			return s(e, Array(e.length));
		},
		arraybuffer: function(e) {
			return d.string.uint8array(e).buffer;
		},
		uint8array: function(e) {
			return s(e, new Uint8Array(e.length));
		},
		nodebuffer: function(e) {
			return s(e, r.allocBuffer(e.length));
		}
	}, d.array = {
		string: l,
		array: o,
		arraybuffer: function(e) {
			return new Uint8Array(e).buffer;
		},
		uint8array: function(e) {
			return new Uint8Array(e);
		},
		nodebuffer: function(e) {
			return r.newBufferFrom(e);
		}
	}, d.arraybuffer = {
		string: function(e) {
			return l(new Uint8Array(e));
		},
		array: function(e) {
			return u(new Uint8Array(e), Array(e.byteLength));
		},
		arraybuffer: o,
		uint8array: function(e) {
			return new Uint8Array(e);
		},
		nodebuffer: function(e) {
			return r.newBufferFrom(new Uint8Array(e));
		}
	}, d.uint8array = {
		string: l,
		array: function(e) {
			return u(e, Array(e.length));
		},
		arraybuffer: function(e) {
			return e.buffer;
		},
		uint8array: o,
		nodebuffer: function(e) {
			return r.newBufferFrom(e);
		}
	}, d.nodebuffer = {
		string: l,
		array: function(e) {
			return u(e, Array(e.length));
		},
		arraybuffer: function(e) {
			return d.nodebuffer.uint8array(e).buffer;
		},
		uint8array: function(e) {
			return u(e, new Uint8Array(e.length));
		},
		nodebuffer: o
	}, e.transformTo = function(t, n) {
		return n ||= "", t ? (e.checkSupport(t), d[e.getTypeOf(n)][t](n)) : n;
	}, e.resolve = function(e) {
		for (var t = e.split("/"), n = [], r = 0; r < t.length; r++) {
			var i = t[r];
			i === "." || i === "" && r !== 0 && r !== t.length - 1 || (i === ".." ? n.pop() : n.push(i));
		}
		return n.join("/");
	}, e.getTypeOf = function(e) {
		if (typeof e == "string") return "string";
		if (Object.prototype.toString.call(e) === "[object Array]") return "array";
		if (t.nodebuffer && r.isBuffer(e)) return "nodebuffer";
		if (t.uint8array && e instanceof Uint8Array) return "uint8array";
		if (t.arraybuffer && e instanceof ArrayBuffer) return "arraybuffer";
	}, e.checkSupport = function(e) {
		if (!t[e.toLowerCase()]) throw Error(e + " is not supported by this platform");
	}, e.MAX_VALUE_16BITS = 65535, e.MAX_VALUE_32BITS = -1, e.pretty = function(e) {
		var t = "", n, r;
		for (r = 0; r < (e || "").length; r++) n = e.charCodeAt(r), t += "\\x" + (n < 16 ? "0" : "") + n.toString(16).toUpperCase();
		return t;
	}, e.delay = function(e, t, n) {
		setImmediate(function() {
			e.apply(n || null, t || []);
		});
	}, e.inherits = function(e, t) {
		var n = function() {};
		n.prototype = t.prototype, e.prototype = new n();
	}, e.extend = function() {
		var e = {}, t, n;
		for (t = 0; t < arguments.length; t++) for (n in arguments[t]) Object.prototype.hasOwnProperty.call(arguments[t], n) && e[n] === void 0 && (e[n] = arguments[t][n]);
		return e;
	}, e.prepareContent = function(r, o, s, c, l) {
		return i.Promise.resolve(o).then(function(e) {
			return t.blob && (e instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(e)) !== -1) && typeof FileReader < "u" ? new i.Promise(function(t, n) {
				var r = new FileReader();
				r.onload = function(e) {
					t(e.target.result);
				}, r.onerror = function(e) {
					n(e.target.error);
				}, r.readAsArrayBuffer(e);
			}) : e;
		}).then(function(t) {
			var o = e.getTypeOf(t);
			return o ? (o === "arraybuffer" ? t = e.transformTo("uint8array", t) : o === "string" && (l ? t = n.decode(t) : s && c !== !0 && (t = a(t))), t) : i.Promise.reject(/* @__PURE__ */ Error("Can't read the data of '" + r + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
		});
	};
})), z = /* @__PURE__ */ _(((e, t) => {
	function n(e) {
		this.name = e || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
			data: [],
			end: [],
			error: []
		}, this.previous = null;
	}
	n.prototype = {
		push: function(e) {
			this.emit("data", e);
		},
		end: function() {
			if (this.isFinished) return !1;
			this.flush();
			try {
				this.emit("end"), this.cleanUp(), this.isFinished = !0;
			} catch (e) {
				this.emit("error", e);
			}
			return !0;
		},
		error: function(e) {
			return this.isFinished ? !1 : (this.isPaused ? this.generatedError = e : (this.isFinished = !0, this.emit("error", e), this.previous && this.previous.error(e), this.cleanUp()), !0);
		},
		on: function(e, t) {
			return this._listeners[e].push(t), this;
		},
		cleanUp: function() {
			this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
		},
		emit: function(e, t) {
			if (this._listeners[e]) for (var n = 0; n < this._listeners[e].length; n++) this._listeners[e][n].call(this, t);
		},
		pipe: function(e) {
			return e.registerPrevious(this);
		},
		registerPrevious: function(e) {
			if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
			this.streamInfo = e.streamInfo, this.mergeStreamInfo(), this.previous = e;
			var t = this;
			return e.on("data", function(e) {
				t.processChunk(e);
			}), e.on("end", function() {
				t.end();
			}), e.on("error", function(e) {
				t.error(e);
			}), this;
		},
		pause: function() {
			return this.isPaused || this.isFinished ? !1 : (this.isPaused = !0, this.previous && this.previous.pause(), !0);
		},
		resume: function() {
			if (!this.isPaused || this.isFinished) return !1;
			this.isPaused = !1;
			var e = !1;
			return this.generatedError && (this.error(this.generatedError), e = !0), this.previous && this.previous.resume(), !e;
		},
		flush: function() {},
		processChunk: function(e) {
			this.push(e);
		},
		withStreamInfo: function(e, t) {
			return this.extraStreamInfo[e] = t, this.mergeStreamInfo(), this;
		},
		mergeStreamInfo: function() {
			for (var e in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e) && (this.streamInfo[e] = this.extraStreamInfo[e]);
		},
		lock: function() {
			if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
			this.isLocked = !0, this.previous && this.previous.lock();
		},
		toString: function() {
			var e = "Worker " + this.name;
			return this.previous ? this.previous + " -> " + e : e;
		}
	}, t.exports = n;
})), se = /* @__PURE__ */ _(((e) => {
	for (var t = R(), n = P(), r = F(), i = z(), a = Array(256), o = 0; o < 256; o++) a[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
	a[254] = a[254] = 1;
	var s = function(e) {
		var t, r, i, a, o, s = e.length, c = 0;
		for (a = 0; a < s; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
		for (t = n.uint8array ? new Uint8Array(c) : Array(c), o = 0, a = 0; o < c; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), r < 128 ? t[o++] = r : r < 2048 ? (t[o++] = 192 | r >>> 6, t[o++] = 128 | r & 63) : r < 65536 ? (t[o++] = 224 | r >>> 12, t[o++] = 128 | r >>> 6 & 63, t[o++] = 128 | r & 63) : (t[o++] = 240 | r >>> 18, t[o++] = 128 | r >>> 12 & 63, t[o++] = 128 | r >>> 6 & 63, t[o++] = 128 | r & 63);
		return t;
	}, c = function(e, t) {
		var n;
		for (t ||= e.length, t > e.length && (t = e.length), n = t - 1; n >= 0 && (e[n] & 192) == 128;) n--;
		return n < 0 || n === 0 ? t : n + a[e[n]] > t ? n : t;
	}, l = function(e) {
		var n, r, i, o, s = e.length, c = Array(s * 2);
		for (r = 0, n = 0; n < s;) {
			if (i = e[n++], i < 128) {
				c[r++] = i;
				continue;
			}
			if (o = a[i], o > 4) {
				c[r++] = 65533, n += o - 1;
				continue;
			}
			for (i &= o === 2 ? 31 : o === 3 ? 15 : 7; o > 1 && n < s;) i = i << 6 | e[n++] & 63, o--;
			if (o > 1) {
				c[r++] = 65533;
				continue;
			}
			i < 65536 ? c[r++] = i : (i -= 65536, c[r++] = 55296 | i >> 10 & 1023, c[r++] = 56320 | i & 1023);
		}
		return c.length !== r && (c.subarray ? c = c.subarray(0, r) : c.length = r), t.applyFromCharCode(c);
	};
	e.utf8encode = function(e) {
		return n.nodebuffer ? r.newBufferFrom(e, "utf-8") : s(e);
	}, e.utf8decode = function(e) {
		return n.nodebuffer ? t.transformTo("nodebuffer", e).toString("utf-8") : (e = t.transformTo(n.uint8array ? "uint8array" : "array", e), l(e));
	};
	function u() {
		i.call(this, "utf-8 decode"), this.leftOver = null;
	}
	t.inherits(u, i), u.prototype.processChunk = function(r) {
		var i = t.transformTo(n.uint8array ? "uint8array" : "array", r.data);
		if (this.leftOver && this.leftOver.length) {
			if (n.uint8array) {
				var a = i;
				i = new Uint8Array(a.length + this.leftOver.length), i.set(this.leftOver, 0), i.set(a, this.leftOver.length);
			} else i = this.leftOver.concat(i);
			this.leftOver = null;
		}
		var o = c(i), s = i;
		o !== i.length && (n.uint8array ? (s = i.subarray(0, o), this.leftOver = i.subarray(o, i.length)) : (s = i.slice(0, o), this.leftOver = i.slice(o, i.length))), this.push({
			data: e.utf8decode(s),
			meta: r.meta
		});
	}, u.prototype.flush = function() {
		this.leftOver && this.leftOver.length && (this.push({
			data: e.utf8decode(this.leftOver),
			meta: {}
		}), this.leftOver = null);
	}, e.Utf8DecodeWorker = u;
	function d() {
		i.call(this, "utf-8 encode");
	}
	t.inherits(d, i), d.prototype.processChunk = function(t) {
		this.push({
			data: e.utf8encode(t.data),
			meta: t.meta
		});
	}, e.Utf8EncodeWorker = d;
})), ce = /* @__PURE__ */ _(((e, t) => {
	var n = z(), r = R();
	function i(e) {
		n.call(this, "ConvertWorker to " + e), this.destType = e;
	}
	r.inherits(i, n), i.prototype.processChunk = function(e) {
		this.push({
			data: r.transformTo(this.destType, e.data),
			meta: e.meta
		});
	}, t.exports = i;
})), B = /* @__PURE__ */ _(((e, t) => {
	var n = re().Readable;
	R().inherits(r, n);
	function r(e, t, r) {
		n.call(this, t), this._helper = e;
		var i = this;
		e.on("data", function(e, t) {
			i.push(e) || i._helper.pause(), r && r(t);
		}).on("error", function(e) {
			i.emit("error", e);
		}).on("end", function() {
			i.push(null);
		});
	}
	r.prototype._read = function() {
		this._helper.resume();
	}, t.exports = r;
})), le = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = ce(), i = z(), a = ie(), o = P(), s = I(), c = null;
	if (o.nodestream) try {
		c = B();
	} catch {}
	function l(e, t, r) {
		switch (e) {
			case "blob": return n.newBlob(n.transformTo("arraybuffer", t), r);
			case "base64": return a.encode(t);
			default: return n.transformTo(e, t);
		}
	}
	function u(e, t) {
		var n, r = 0, i = null, a = 0;
		for (n = 0; n < t.length; n++) a += t[n].length;
		switch (e) {
			case "string": return t.join("");
			case "array": return Array.prototype.concat.apply([], t);
			case "uint8array":
				for (i = new Uint8Array(a), n = 0; n < t.length; n++) i.set(t[n], r), r += t[n].length;
				return i;
			case "nodebuffer": return Buffer.concat(t);
			default: throw Error("concat : unsupported type '" + e + "'");
		}
	}
	function d(e, t) {
		return new s.Promise(function(n, r) {
			var i = [], a = e._internalType, o = e._outputType, s = e._mimeType;
			e.on("data", function(e, n) {
				i.push(e), t && t(n);
			}).on("error", function(e) {
				i = [], r(e);
			}).on("end", function() {
				try {
					n(l(o, u(a, i), s));
				} catch (e) {
					r(e);
				}
				i = [];
			}).resume();
		});
	}
	function f(e, t, a) {
		var o = t;
		switch (t) {
			case "blob":
			case "arraybuffer":
				o = "uint8array";
				break;
			case "base64":
				o = "string";
				break;
		}
		try {
			this._internalType = o, this._outputType = t, this._mimeType = a, n.checkSupport(o), this._worker = e.pipe(new r(o)), e.lock();
		} catch (e) {
			this._worker = new i("error"), this._worker.error(e);
		}
	}
	f.prototype = {
		accumulate: function(e) {
			return d(this, e);
		},
		on: function(e, t) {
			var r = this;
			return e === "data" ? this._worker.on(e, function(e) {
				t.call(r, e.data, e.meta);
			}) : this._worker.on(e, function() {
				n.delay(t, arguments, r);
			}), this;
		},
		resume: function() {
			return n.delay(this._worker.resume, [], this._worker), this;
		},
		pause: function() {
			return this._worker.pause(), this;
		},
		toNodejsStream: function(e) {
			if (n.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw Error(this._outputType + " is not supported by this method");
			return new c(this, { objectMode: this._outputType !== "nodebuffer" }, e);
		}
	}, t.exports = f;
})), ue = /* @__PURE__ */ _(((e) => {
	e.base64 = !1, e.binary = !1, e.dir = !1, e.createFolders = !0, e.date = null, e.compression = null, e.compressionOptions = null, e.comment = null, e.unixPermissions = null, e.dosPermissions = null;
})), V = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = z(), i = 16 * 1024;
	function a(e) {
		r.call(this, "DataWorker");
		var t = this;
		this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, e.then(function(e) {
			t.dataIsReady = !0, t.data = e, t.max = e && e.length || 0, t.type = n.getTypeOf(e), t.isPaused || t._tickAndRepeat();
		}, function(e) {
			t.error(e);
		});
	}
	n.inherits(a, r), a.prototype.cleanUp = function() {
		r.prototype.cleanUp.call(this), this.data = null;
	}, a.prototype.resume = function() {
		return r.prototype.resume.call(this) ? (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, n.delay(this._tickAndRepeat, [], this)), !0) : !1;
	}, a.prototype._tickAndRepeat = function() {
		this._tickScheduled = !1, !(this.isPaused || this.isFinished) && (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
	}, a.prototype._tick = function() {
		if (this.isPaused || this.isFinished) return !1;
		var e = i, t = null, n = Math.min(this.max, this.index + e);
		if (this.index >= this.max) return this.end();
		switch (this.type) {
			case "string":
				t = this.data.substring(this.index, n);
				break;
			case "uint8array":
				t = this.data.subarray(this.index, n);
				break;
			case "array":
			case "nodebuffer":
				t = this.data.slice(this.index, n);
				break;
		}
		return this.index = n, this.push({
			data: t,
			meta: { percent: this.max ? this.index / this.max * 100 : 0 }
		});
	}, t.exports = a;
})), H = /* @__PURE__ */ _(((e, t) => {
	var n = R();
	function r() {
		for (var e, t = [], n = 0; n < 256; n++) {
			e = n;
			for (var r = 0; r < 8; r++) e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
			t[n] = e;
		}
		return t;
	}
	var i = r();
	function a(e, t, n, r) {
		var a = i, o = r + n;
		e ^= -1;
		for (var s = r; s < o; s++) e = e >>> 8 ^ a[(e ^ t[s]) & 255];
		return e ^ -1;
	}
	function o(e, t, n, r) {
		var a = i, o = r + n;
		e ^= -1;
		for (var s = r; s < o; s++) e = e >>> 8 ^ a[(e ^ t.charCodeAt(s)) & 255];
		return e ^ -1;
	}
	t.exports = function(e, t) {
		return e === void 0 || !e.length ? 0 : n.getTypeOf(e) === "string" ? o(t | 0, e, e.length, 0) : a(t | 0, e, e.length, 0);
	};
})), U = /* @__PURE__ */ _(((e, t) => {
	var n = z(), r = H(), i = R();
	function a() {
		n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
	}
	i.inherits(a, n), a.prototype.processChunk = function(e) {
		this.streamInfo.crc32 = r(e.data, this.streamInfo.crc32 || 0), this.push(e);
	}, t.exports = a;
})), de = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = z();
	function i(e) {
		r.call(this, "DataLengthProbe for " + e), this.propName = e, this.withStreamInfo(e, 0);
	}
	n.inherits(i, r), i.prototype.processChunk = function(e) {
		if (e) {
			var t = this.streamInfo[this.propName] || 0;
			this.streamInfo[this.propName] = t + e.data.length;
		}
		r.prototype.processChunk.call(this, e);
	}, t.exports = i;
})), fe = /* @__PURE__ */ _(((e, t) => {
	var n = I(), r = V(), i = U(), a = de();
	function o(e, t, n, r, i) {
		this.compressedSize = e, this.uncompressedSize = t, this.crc32 = n, this.compression = r, this.compressedContent = i;
	}
	o.prototype = {
		getContentWorker: function() {
			var e = new r(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), t = this;
			return e.on("end", function() {
				if (this.streamInfo.data_length !== t.uncompressedSize) throw Error("Bug : uncompressed data size mismatch");
			}), e;
		},
		getCompressedWorker: function() {
			return new r(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
		}
	}, o.createWorkerFrom = function(e, t, n) {
		return e.pipe(new i()).pipe(new a("uncompressedSize")).pipe(t.compressWorker(n)).pipe(new a("compressedSize")).withStreamInfo("compression", t);
	}, t.exports = o;
})), W = /* @__PURE__ */ _(((e, t) => {
	var n = le(), r = V(), i = se(), a = fe(), o = z(), s = function(e, t, n) {
		this.name = e, this.dir = n.dir, this.date = n.date, this.comment = n.comment, this.unixPermissions = n.unixPermissions, this.dosPermissions = n.dosPermissions, this._data = t, this._dataBinary = n.binary, this.options = {
			compression: n.compression,
			compressionOptions: n.compressionOptions
		};
	};
	s.prototype = {
		internalStream: function(e) {
			var t = null, r = "string";
			try {
				if (!e) throw Error("No output type specified.");
				r = e.toLowerCase();
				var a = r === "string" || r === "text";
				(r === "binarystring" || r === "text") && (r = "string"), t = this._decompressWorker();
				var s = !this._dataBinary;
				s && !a && (t = t.pipe(new i.Utf8EncodeWorker())), !s && a && (t = t.pipe(new i.Utf8DecodeWorker()));
			} catch (e) {
				t = new o("error"), t.error(e);
			}
			return new n(t, r, "");
		},
		async: function(e, t) {
			return this.internalStream(e).accumulate(t);
		},
		nodeStream: function(e, t) {
			return this.internalStream(e || "nodebuffer").toNodejsStream(t);
		},
		_compressWorker: function(e, t) {
			if (this._data instanceof a && this._data.compression.magic === e.magic) return this._data.getCompressedWorker();
			var n = this._decompressWorker();
			return this._dataBinary || (n = n.pipe(new i.Utf8EncodeWorker())), a.createWorkerFrom(n, e, t);
		},
		_decompressWorker: function() {
			return this._data instanceof a ? this._data.getContentWorker() : this._data instanceof o ? this._data : new r(this._data);
		}
	};
	for (var c = [
		"asText",
		"asBinary",
		"asNodeBuffer",
		"asUint8Array",
		"asArrayBuffer"
	], l = function() {
		throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
	}, u = 0; u < c.length; u++) s.prototype[c[u]] = l;
	t.exports = s;
})), pe = /* @__PURE__ */ _(((e) => {
	var t = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function n(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	e.assign = function(e) {
		for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
			var r = t.shift();
			if (r) {
				if (typeof r != "object") throw TypeError(r + "must be non-object");
				for (var i in r) n(r, i) && (e[i] = r[i]);
			}
		}
		return e;
	}, e.shrinkBuf = function(e, t) {
		return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
	};
	var r = {
		arraySet: function(e, t, n, r, i) {
			if (t.subarray && e.subarray) {
				e.set(t.subarray(n, n + r), i);
				return;
			}
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			var t, n, r = 0, i, a, o;
			for (t = 0, n = e.length; t < n; t++) r += e[t].length;
			for (o = new Uint8Array(r), i = 0, t = 0, n = e.length; t < n; t++) a = e[t], o.set(a, i), i += a.length;
			return o;
		}
	}, i = {
		arraySet: function(e, t, n, r, i) {
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			return [].concat.apply([], e);
		}
	};
	e.setTyped = function(t) {
		t ? (e.Buf8 = Uint8Array, e.Buf16 = Uint16Array, e.Buf32 = Int32Array, e.assign(e, r)) : (e.Buf8 = Array, e.Buf16 = Array, e.Buf32 = Array, e.assign(e, i));
	}, e.setTyped(t);
})), G = /* @__PURE__ */ _(((e) => {
	var t = pe(), n = 4, r = 0, i = 1, a = 2;
	function o(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	var s = 0, c = 1, l = 2, u = 3, d = 258, f = 29, p = 256, m = p + 1 + f, h = 30, g = 19, _ = 2 * m + 1, v = 15, ee = 16, y = 7, b = 256, x = 16, S = 17, C = 18, w = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], T = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], E = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], D = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], O = 512, k = Array((m + 2) * 2);
	o(k);
	var A = Array(h * 2);
	o(A);
	var j = Array(O);
	o(j);
	var M = Array(d - u + 1);
	o(M);
	var N = Array(f);
	o(N);
	var te = Array(h);
	o(te);
	function ne(e, t, n, r, i) {
		this.static_tree = e, this.extra_bits = t, this.extra_base = n, this.elems = r, this.max_length = i, this.has_stree = e && e.length;
	}
	var re, P, ie;
	function F(e, t) {
		this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
	}
	function ae(e) {
		return e < 256 ? j[e] : j[256 + (e >>> 7)];
	}
	function oe(e, t) {
		e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
	}
	function I(e, t, n) {
		e.bi_valid > ee - n ? (e.bi_buf |= t << e.bi_valid & 65535, oe(e, e.bi_buf), e.bi_buf = t >> ee - e.bi_valid, e.bi_valid += n - ee) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
	}
	function L(e, t, n) {
		I(e, n[t * 2], n[t * 2 + 1]);
	}
	function R(e, t) {
		var n = 0;
		do
			n |= e & 1, e >>>= 1, n <<= 1;
		while (--t > 0);
		return n >>> 1;
	}
	function z(e) {
		e.bi_valid === 16 ? (oe(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
	}
	function se(e, t) {
		var n = t.dyn_tree, r = t.max_code, i = t.stat_desc.static_tree, a = t.stat_desc.has_stree, o = t.stat_desc.extra_bits, s = t.stat_desc.extra_base, c = t.stat_desc.max_length, l, u, d, f, p, m, h = 0;
		for (f = 0; f <= v; f++) e.bl_count[f] = 0;
		for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < _; l++) u = e.heap[l], f = n[n[u * 2 + 1] * 2 + 1] + 1, f > c && (f = c, h++), n[u * 2 + 1] = f, !(u > r) && (e.bl_count[f]++, p = 0, u >= s && (p = o[u - s]), m = n[u * 2], e.opt_len += m * (f + p), a && (e.static_len += m * (i[u * 2 + 1] + p)));
		if (h !== 0) {
			do {
				for (f = c - 1; e.bl_count[f] === 0;) f--;
				e.bl_count[f]--, e.bl_count[f + 1] += 2, e.bl_count[c]--, h -= 2;
			} while (h > 0);
			for (f = c; f !== 0; f--) for (u = e.bl_count[f]; u !== 0;) d = e.heap[--l], !(d > r) && (n[d * 2 + 1] !== f && (e.opt_len += (f - n[d * 2 + 1]) * n[d * 2], n[d * 2 + 1] = f), u--);
		}
	}
	function ce(e, t, n) {
		var r = Array(v + 1), i = 0, a, o;
		for (a = 1; a <= v; a++) r[a] = i = i + n[a - 1] << 1;
		for (o = 0; o <= t; o++) {
			var s = e[o * 2 + 1];
			s !== 0 && (e[o * 2] = R(r[s]++, s));
		}
	}
	function B() {
		var e, t, n, r, i, a = Array(v + 1);
		for (n = 0, r = 0; r < f - 1; r++) for (N[r] = n, e = 0; e < 1 << w[r]; e++) M[n++] = r;
		for (M[n - 1] = r, i = 0, r = 0; r < 16; r++) for (te[r] = i, e = 0; e < 1 << T[r]; e++) j[i++] = r;
		for (i >>= 7; r < h; r++) for (te[r] = i << 7, e = 0; e < 1 << T[r] - 7; e++) j[256 + i++] = r;
		for (t = 0; t <= v; t++) a[t] = 0;
		for (e = 0; e <= 143;) k[e * 2 + 1] = 8, e++, a[8]++;
		for (; e <= 255;) k[e * 2 + 1] = 9, e++, a[9]++;
		for (; e <= 279;) k[e * 2 + 1] = 7, e++, a[7]++;
		for (; e <= 287;) k[e * 2 + 1] = 8, e++, a[8]++;
		for (ce(k, m + 1, a), e = 0; e < h; e++) A[e * 2 + 1] = 5, A[e * 2] = R(e, 5);
		re = new ne(k, w, p + 1, m, v), P = new ne(A, T, 0, h, v), ie = new ne([], E, 0, g, y);
	}
	function le(e) {
		var t;
		for (t = 0; t < m; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < h; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < g; t++) e.bl_tree[t * 2] = 0;
		e.dyn_ltree[b * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
	}
	function ue(e) {
		e.bi_valid > 8 ? oe(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
	}
	function V(e, n, r, i) {
		ue(e), i && (oe(e, r), oe(e, ~r)), t.arraySet(e.pending_buf, e.window, n, r, e.pending), e.pending += r;
	}
	function H(e, t, n, r) {
		var i = t * 2, a = n * 2;
		return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
	}
	function U(e, t, n) {
		for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && H(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !H(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
		e.heap[n] = r;
	}
	function de(e, t, n) {
		var r, i, a = 0, o, s;
		if (e.last_lit !== 0) do
			r = e.pending_buf[e.d_buf + a * 2] << 8 | e.pending_buf[e.d_buf + a * 2 + 1], i = e.pending_buf[e.l_buf + a], a++, r === 0 ? L(e, i, t) : (o = M[i], L(e, o + p + 1, t), s = w[o], s !== 0 && (i -= N[o], I(e, i, s)), r--, o = ae(r), L(e, o, n), s = T[o], s !== 0 && (r -= te[o], I(e, r, s)));
		while (a < e.last_lit);
		L(e, b, t);
	}
	function fe(e, t) {
		var n = t.dyn_tree, r = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.elems, o, s, c = -1, l;
		for (e.heap_len = 0, e.heap_max = _, o = 0; o < a; o++) n[o * 2] === 0 ? n[o * 2 + 1] = 0 : (e.heap[++e.heap_len] = c = o, e.depth[o] = 0);
		for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, n[l * 2] = 1, e.depth[l] = 0, e.opt_len--, i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) U(e, n, o);
		l = a;
		do
			o = e.heap[1], e.heap[1] = e.heap[e.heap_len--], U(e, n, 1), s = e.heap[1], e.heap[--e.heap_max] = o, e.heap[--e.heap_max] = s, n[l * 2] = n[o * 2] + n[s * 2], e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1, n[o * 2 + 1] = n[s * 2 + 1] = l, e.heap[1] = l++, U(e, n, 1);
		while (e.heap_len >= 2);
		e.heap[--e.heap_max] = e.heap[1], se(e, t), ce(n, c, e.bl_count);
	}
	function W(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++) a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o) && (s < l ? e.bl_tree[a * 2] += s : a === 0 ? s <= 10 ? e.bl_tree[S * 2]++ : e.bl_tree[C * 2]++ : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[x * 2]++), s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4));
	}
	function G(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o)) {
			if (s < l) do
				L(e, a, e.bl_tree);
			while (--s !== 0);
			else a === 0 ? s <= 10 ? (L(e, S, e.bl_tree), I(e, s - 3, 3)) : (L(e, C, e.bl_tree), I(e, s - 11, 7)) : (a !== i && (L(e, a, e.bl_tree), s--), L(e, x, e.bl_tree), I(e, s - 3, 2));
			s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4);
		}
	}
	function K(e) {
		var t;
		for (W(e, e.dyn_ltree, e.l_desc.max_code), W(e, e.dyn_dtree, e.d_desc.max_code), fe(e, e.bl_desc), t = g - 1; t >= 3 && e.bl_tree[D[t] * 2 + 1] === 0; t--);
		return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
	}
	function q(e, t, n, r) {
		var i;
		for (I(e, t - 257, 5), I(e, n - 1, 5), I(e, r - 4, 4), i = 0; i < r; i++) I(e, e.bl_tree[D[i] * 2 + 1], 3);
		G(e, e.dyn_ltree, t - 1), G(e, e.dyn_dtree, n - 1);
	}
	function J(e) {
		var t = 4093624447, n;
		for (n = 0; n <= 31; n++, t >>>= 1) if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return i;
		for (n = 32; n < p; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
		return r;
	}
	var me = !1;
	function Y(e) {
		me ||= (B(), !0), e.l_desc = new F(e.dyn_ltree, re), e.d_desc = new F(e.dyn_dtree, P), e.bl_desc = new F(e.bl_tree, ie), e.bi_buf = 0, e.bi_valid = 0, le(e);
	}
	function X(e, t, n, r) {
		I(e, (s << 1) + +!!r, 3), V(e, t, n, !0);
	}
	function he(e) {
		I(e, c << 1, 3), L(e, b, k), z(e);
	}
	function ge(e, t, r, i) {
		var o, s, u = 0;
		e.level > 0 ? (e.strm.data_type === a && (e.strm.data_type = J(e)), fe(e, e.l_desc), fe(e, e.d_desc), u = K(e), o = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= o && (o = s)) : o = s = r + 5, r + 4 <= o && t !== -1 ? X(e, t, r, i) : e.strategy === n || s === o ? (I(e, (c << 1) + +!!i, 3), de(e, k, A)) : (I(e, (l << 1) + +!!i, 3), q(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1), de(e, e.dyn_ltree, e.dyn_dtree)), le(e), i && ue(e);
	}
	function Z(e, t, n) {
		return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = n & 255, e.last_lit++, t === 0 ? e.dyn_ltree[n * 2]++ : (e.matches++, t--, e.dyn_ltree[(M[n] + p + 1) * 2]++, e.dyn_dtree[ae(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
	}
	e._tr_init = Y, e._tr_stored_block = X, e._tr_flush_block = ge, e._tr_tally = Z, e._tr_align = he;
})), K = /* @__PURE__ */ _(((e, t) => {
	function n(e, t, n, r) {
		for (var i = e & 65535 | 0, a = e >>> 16 & 65535 | 0, o = 0; n !== 0;) {
			o = n > 2e3 ? 2e3 : n, n -= o;
			do
				i = i + t[r++] | 0, a = a + i | 0;
			while (--o);
			i %= 65521, a %= 65521;
		}
		return i | a << 16 | 0;
	}
	t.exports = n;
})), q = /* @__PURE__ */ _(((e, t) => {
	function n() {
		for (var e, t = [], n = 0; n < 256; n++) {
			e = n;
			for (var r = 0; r < 8; r++) e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
			t[n] = e;
		}
		return t;
	}
	var r = n();
	function i(e, t, n, i) {
		var a = r, o = i + n;
		e ^= -1;
		for (var s = i; s < o; s++) e = e >>> 8 ^ a[(e ^ t[s]) & 255];
		return e ^ -1;
	}
	t.exports = i;
})), J = /* @__PURE__ */ _(((e, t) => {
	t.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), me = /* @__PURE__ */ _(((e) => {
	var t = pe(), n = G(), r = K(), i = q(), a = J(), o = 0, s = 1, c = 3, l = 4, u = 5, d = 0, f = 1, p = -2, m = -3, h = -5, g = -1, _ = 1, v = 2, ee = 3, y = 4, b = 0, x = 2, S = 8, C = 9, w = 15, T = 8, E = 286, D = 30, O = 19, k = 2 * E + 1, A = 15, j = 3, M = 258, N = M + j + 1, te = 32, ne = 42, re = 69, P = 73, ie = 91, F = 103, ae = 113, oe = 666, I = 1, L = 2, R = 3, z = 4, se = 3;
	function ce(e, t) {
		return e.msg = a[t], t;
	}
	function B(e) {
		return (e << 1) - (e > 4 ? 9 : 0);
	}
	function le(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	function ue(e) {
		var n = e.state, r = n.pending;
		r > e.avail_out && (r = e.avail_out), r !== 0 && (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out), e.next_out += r, n.pending_out += r, e.total_out += r, e.avail_out -= r, n.pending -= r, n.pending === 0 && (n.pending_out = 0));
	}
	function V(e, t) {
		n._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, ue(e.strm);
	}
	function H(e, t) {
		e.pending_buf[e.pending++] = t;
	}
	function U(e, t) {
		e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
	}
	function de(e, n, a, o) {
		var s = e.avail_in;
		return s > o && (s = o), s === 0 ? 0 : (e.avail_in -= s, t.arraySet(n, e.input, e.next_in, s, a), e.state.wrap === 1 ? e.adler = r(e.adler, n, s, a) : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)), e.next_in += s, e.total_in += s, s);
	}
	function fe(e, t) {
		var n = e.max_chain_length, r = e.strstart, i, a, o = e.prev_length, s = e.nice_match, c = e.strstart > e.w_size - N ? e.strstart - (e.w_size - N) : 0, l = e.window, u = e.w_mask, d = e.prev, f = e.strstart + M, p = l[r + o - 1], m = l[r + o];
		e.prev_length >= e.good_match && (n >>= 2), s > e.lookahead && (s = e.lookahead);
		do {
			if (i = t, l[i + o] !== m || l[i + o - 1] !== p || l[i] !== l[r] || l[++i] !== l[r + 1]) continue;
			r += 2, i++;
			do			;
while (l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && r < f);
			if (a = M - (f - r), r = f - M, a > o) {
				if (e.match_start = t, o = a, a >= s) break;
				p = l[r + o - 1], m = l[r + o];
			}
		} while ((t = d[t & u]) > c && --n !== 0);
		return o <= e.lookahead ? o : e.lookahead;
	}
	function W(e) {
		var n = e.w_size, r, i, a, o, s;
		do {
			if (o = e.window_size - e.lookahead - e.strstart, e.strstart >= n + (n - N)) {
				t.arraySet(e.window, e.window, n, n, 0), e.match_start -= n, e.strstart -= n, e.block_start -= n, i = e.hash_size, r = i;
				do
					a = e.head[--r], e.head[r] = a >= n ? a - n : 0;
				while (--i);
				i = n, r = i;
				do
					a = e.prev[--r], e.prev[r] = a >= n ? a - n : 0;
				while (--i);
				o += n;
			}
			if (e.strm.avail_in === 0) break;
			if (i = de(e.strm, e.window, e.strstart + e.lookahead, o), e.lookahead += i, e.lookahead + e.insert >= j) for (s = e.strstart - e.insert, e.ins_h = e.window[s], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + j - 1]) & e.hash_mask, e.prev[s & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = s, s++, e.insert--, !(e.lookahead + e.insert < j)););
		} while (e.lookahead < N && e.strm.avail_in !== 0);
	}
	function me(e, t) {
		var n = 65535;
		for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
			if (e.lookahead <= 1) {
				if (W(e), e.lookahead === 0 && t === o) return I;
				if (e.lookahead === 0) break;
			}
			e.strstart += e.lookahead, e.lookahead = 0;
			var r = e.block_start + n;
			if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, V(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - N && (V(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (V(e, !0), e.strm.avail_out === 0 ? R : z) : (e.strstart > e.block_start && (V(e, !1), e.strm.avail_out), I);
	}
	function Y(e, t) {
		for (var r, i;;) {
			if (e.lookahead < N) {
				if (W(e), e.lookahead < N && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= j && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - N && (e.match_length = fe(e, r)), e.match_length >= j) if (i = n._tr_tally(e, e.strstart - e.match_start, e.match_length - j), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= j) {
				e.match_length--;
				do
					e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
				while (--e.match_length !== 0);
				e.strstart++;
			} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
			else i = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
			if (i && (V(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = e.strstart < j - 1 ? e.strstart : j - 1, t === l ? (V(e, !0), e.strm.avail_out === 0 ? R : z) : e.last_lit && (V(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function X(e, t) {
		for (var r, i, a;;) {
			if (e.lookahead < N) {
				if (W(e), e.lookahead < N && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= j && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = j - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - N && (e.match_length = fe(e, r), e.match_length <= 5 && (e.strategy === _ || e.match_length === j && e.strstart - e.match_start > 4096) && (e.match_length = j - 1)), e.prev_length >= j && e.match_length <= e.prev_length) {
				a = e.strstart + e.lookahead - j, i = n._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - j), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
				do
					++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
				while (--e.prev_length !== 0);
				if (e.match_available = 0, e.match_length = j - 1, e.strstart++, i && (V(e, !1), e.strm.avail_out === 0)) return I;
			} else if (e.match_available) {
				if (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), i && V(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return I;
			} else e.match_available = 1, e.strstart++, e.lookahead--;
		}
		return e.match_available &&= (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < j - 1 ? e.strstart : j - 1, t === l ? (V(e, !0), e.strm.avail_out === 0 ? R : z) : e.last_lit && (V(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function he(e, t) {
		for (var r, i, a, s, c = e.window;;) {
			if (e.lookahead <= M) {
				if (W(e), e.lookahead <= M && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (e.match_length = 0, e.lookahead >= j && e.strstart > 0 && (a = e.strstart - 1, i = c[a], i === c[++a] && i === c[++a] && i === c[++a])) {
				s = e.strstart + M;
				do				;
while (i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && a < s);
				e.match_length = M - (s - a), e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (e.match_length >= j ? (r = n._tr_tally(e, 1, e.match_length - j), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (V(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (V(e, !0), e.strm.avail_out === 0 ? R : z) : e.last_lit && (V(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function ge(e, t) {
		for (var r;;) {
			if (e.lookahead === 0 && (W(e), e.lookahead === 0)) {
				if (t === o) return I;
				break;
			}
			if (e.match_length = 0, r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (V(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (V(e, !0), e.strm.avail_out === 0 ? R : z) : e.last_lit && (V(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function Z(e, t, n, r, i) {
		this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
	}
	var Q = [
		new Z(0, 0, 0, 0, me),
		new Z(4, 4, 8, 4, Y),
		new Z(4, 5, 16, 8, Y),
		new Z(4, 6, 32, 32, Y),
		new Z(4, 4, 16, 16, X),
		new Z(8, 16, 32, 32, X),
		new Z(8, 16, 128, 128, X),
		new Z(8, 32, 128, 256, X),
		new Z(32, 128, 258, 1024, X),
		new Z(32, 258, 258, 4096, X)
	];
	function _e(e) {
		e.window_size = 2 * e.w_size, le(e.head), e.max_lazy_match = Q[e.level].max_lazy, e.good_match = Q[e.level].good_length, e.nice_match = Q[e.level].nice_length, e.max_chain_length = Q[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = j - 1, e.match_available = 0, e.ins_h = 0;
	}
	function ve() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = S, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new t.Buf16(k * 2), this.dyn_dtree = new t.Buf16((2 * D + 1) * 2), this.bl_tree = new t.Buf16((2 * O + 1) * 2), le(this.dyn_ltree), le(this.dyn_dtree), le(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new t.Buf16(A + 1), this.heap = new t.Buf16(2 * E + 1), le(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new t.Buf16(2 * E + 1), le(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function ye(e) {
		var t;
		return !e || !e.state ? ce(e, p) : (e.total_in = e.total_out = 0, e.data_type = x, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? ne : ae, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = o, n._tr_init(t), d);
	}
	function be(e) {
		var t = ye(e);
		return t === d && _e(e.state), t;
	}
	function xe(e, t) {
		return !e || !e.state || e.state.wrap !== 2 ? p : (e.state.gzhead = t, d);
	}
	function Se(e, n, r, i, a, o) {
		if (!e) return p;
		var s = 1;
		if (n === g && (n = 6), i < 0 ? (s = 0, i = -i) : i > 15 && (s = 2, i -= 16), a < 1 || a > C || r !== S || i < 8 || i > 15 || n < 0 || n > 9 || o < 0 || o > y) return ce(e, p);
		i === 8 && (i = 9);
		var c = new ve();
		return e.state = c, c.strm = e, c.wrap = s, c.gzhead = null, c.w_bits = i, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + j - 1) / j), c.window = new t.Buf8(c.w_size * 2), c.head = new t.Buf16(c.hash_size), c.prev = new t.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = c.lit_bufsize * 4, c.pending_buf = new t.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = n, c.strategy = o, c.method = r, be(e);
	}
	function Ce(e, t) {
		return Se(e, t, S, w, T, b);
	}
	function $(e, t) {
		var r, a, m, g;
		if (!e || !e.state || t > u || t < 0) return e ? ce(e, p) : p;
		if (a = e.state, !e.output || !e.input && e.avail_in !== 0 || a.status === oe && t !== l) return ce(e, e.avail_out === 0 ? h : p);
		if (a.strm = e, r = a.last_flush, a.last_flush = t, a.status === ne) if (a.wrap === 2) e.adler = 0, H(a, 31), H(a, 139), H(a, 8), a.gzhead ? (H(a, +!!a.gzhead.text + (a.gzhead.hcrc ? 2 : 0) + (a.gzhead.extra ? 4 : 0) + (a.gzhead.name ? 8 : 0) + (a.gzhead.comment ? 16 : 0)), H(a, a.gzhead.time & 255), H(a, a.gzhead.time >> 8 & 255), H(a, a.gzhead.time >> 16 & 255), H(a, a.gzhead.time >> 24 & 255), H(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), H(a, a.gzhead.os & 255), a.gzhead.extra && a.gzhead.extra.length && (H(a, a.gzhead.extra.length & 255), H(a, a.gzhead.extra.length >> 8 & 255)), a.gzhead.hcrc && (e.adler = i(e.adler, a.pending_buf, a.pending, 0)), a.gzindex = 0, a.status = re) : (H(a, 0), H(a, 0), H(a, 0), H(a, 0), H(a, 0), H(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), H(a, se), a.status = ae);
		else {
			var _ = S + (a.w_bits - 8 << 4) << 8, y = -1;
			y = a.strategy >= v || a.level < 2 ? 0 : a.level < 6 ? 1 : a.level === 6 ? 2 : 3, _ |= y << 6, a.strstart !== 0 && (_ |= te), _ += 31 - _ % 31, a.status = ae, U(a, _), a.strstart !== 0 && (U(a, e.adler >>> 16), U(a, e.adler & 65535)), e.adler = 1;
		}
		if (a.status === re) if (a.gzhead.extra) {
			for (m = a.pending; a.gzindex < (a.gzhead.extra.length & 65535) && !(a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), ue(e), m = a.pending, a.pending === a.pending_buf_size));) H(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++;
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), a.gzindex === a.gzhead.extra.length && (a.gzindex = 0, a.status = P);
		} else a.status = P;
		if (a.status === P) if (a.gzhead.name) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), ue(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.name.length ? a.gzhead.name.charCodeAt(a.gzindex++) & 255 : 0, H(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.gzindex = 0, a.status = ie);
		} else a.status = ie;
		if (a.status === ie) if (a.gzhead.comment) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), ue(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.comment.length ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255 : 0, H(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.status = F);
		} else a.status = F;
		if (a.status === F && (a.gzhead.hcrc ? (a.pending + 2 > a.pending_buf_size && ue(e), a.pending + 2 <= a.pending_buf_size && (H(a, e.adler & 255), H(a, e.adler >> 8 & 255), e.adler = 0, a.status = ae)) : a.status = ae), a.pending !== 0) {
			if (ue(e), e.avail_out === 0) return a.last_flush = -1, d;
		} else if (e.avail_in === 0 && B(t) <= B(r) && t !== l) return ce(e, h);
		if (a.status === oe && e.avail_in !== 0) return ce(e, h);
		if (e.avail_in !== 0 || a.lookahead !== 0 || t !== o && a.status !== oe) {
			var b = a.strategy === v ? ge(a, t) : a.strategy === ee ? he(a, t) : Q[a.level].func(a, t);
			if ((b === R || b === z) && (a.status = oe), b === I || b === R) return e.avail_out === 0 && (a.last_flush = -1), d;
			if (b === L && (t === s ? n._tr_align(a) : t !== u && (n._tr_stored_block(a, 0, 0, !1), t === c && (le(a.head), a.lookahead === 0 && (a.strstart = 0, a.block_start = 0, a.insert = 0))), ue(e), e.avail_out === 0)) return a.last_flush = -1, d;
		}
		return t === l ? a.wrap <= 0 ? f : (a.wrap === 2 ? (H(a, e.adler & 255), H(a, e.adler >> 8 & 255), H(a, e.adler >> 16 & 255), H(a, e.adler >> 24 & 255), H(a, e.total_in & 255), H(a, e.total_in >> 8 & 255), H(a, e.total_in >> 16 & 255), H(a, e.total_in >> 24 & 255)) : (U(a, e.adler >>> 16), U(a, e.adler & 65535)), ue(e), a.wrap > 0 && (a.wrap = -a.wrap), a.pending === 0 ? f : d) : d;
	}
	function we(e) {
		var t;
		return !e || !e.state ? p : (t = e.state.status, t !== ne && t !== re && t !== P && t !== ie && t !== F && t !== ae && t !== oe ? ce(e, p) : (e.state = null, t === ae ? ce(e, m) : d));
	}
	function Te(e, n) {
		var i = n.length, a, o, s, c, l, u, f, m;
		if (!e || !e.state || (a = e.state, c = a.wrap, c === 2 || c === 1 && a.status !== ne || a.lookahead)) return p;
		for (c === 1 && (e.adler = r(e.adler, n, i, 0)), a.wrap = 0, i >= a.w_size && (c === 0 && (le(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0), m = new t.Buf8(a.w_size), t.arraySet(m, n, i - a.w_size, a.w_size, 0), n = m, i = a.w_size), l = e.avail_in, u = e.next_in, f = e.input, e.avail_in = i, e.next_in = 0, e.input = n, W(a); a.lookahead >= j;) {
			o = a.strstart, s = a.lookahead - (j - 1);
			do
				a.ins_h = (a.ins_h << a.hash_shift ^ a.window[o + j - 1]) & a.hash_mask, a.prev[o & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = o, o++;
			while (--s);
			a.strstart = o, a.lookahead = j - 1, W(a);
		}
		return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = j - 1, a.match_available = 0, e.next_in = u, e.input = f, e.avail_in = l, a.wrap = c, d;
	}
	e.deflateInit = Ce, e.deflateInit2 = Se, e.deflateReset = be, e.deflateResetKeep = ye, e.deflateSetHeader = xe, e.deflate = $, e.deflateEnd = we, e.deflateSetDictionary = Te, e.deflateInfo = "pako deflate (from Nodeca project)";
})), Y = /* @__PURE__ */ _(((e) => {
	var t = pe(), n = !0, r = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		n = !1;
	}
	try {
		String.fromCharCode.apply(null, new Uint8Array(1));
	} catch {
		r = !1;
	}
	for (var i = new t.Buf8(256), a = 0; a < 256; a++) i[a] = a >= 252 ? 6 : a >= 248 ? 5 : a >= 240 ? 4 : a >= 224 ? 3 : a >= 192 ? 2 : 1;
	i[254] = i[254] = 1, e.string2buf = function(e) {
		var n, r, i, a, o, s = e.length, c = 0;
		for (a = 0; a < s; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
		for (n = new t.Buf8(c), o = 0, a = 0; o < c; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), r < 128 ? n[o++] = r : r < 2048 ? (n[o++] = 192 | r >>> 6, n[o++] = 128 | r & 63) : r < 65536 ? (n[o++] = 224 | r >>> 12, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63) : (n[o++] = 240 | r >>> 18, n[o++] = 128 | r >>> 12 & 63, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63);
		return n;
	};
	function o(e, i) {
		if (i < 65534 && (e.subarray && r || !e.subarray && n)) return String.fromCharCode.apply(null, t.shrinkBuf(e, i));
		for (var a = "", o = 0; o < i; o++) a += String.fromCharCode(e[o]);
		return a;
	}
	e.buf2binstring = function(e) {
		return o(e, e.length);
	}, e.binstring2buf = function(e) {
		for (var n = new t.Buf8(e.length), r = 0, i = n.length; r < i; r++) n[r] = e.charCodeAt(r);
		return n;
	}, e.buf2string = function(e, t) {
		var n, r, a, s, c = t || e.length, l = Array(c * 2);
		for (r = 0, n = 0; n < c;) {
			if (a = e[n++], a < 128) {
				l[r++] = a;
				continue;
			}
			if (s = i[a], s > 4) {
				l[r++] = 65533, n += s - 1;
				continue;
			}
			for (a &= s === 2 ? 31 : s === 3 ? 15 : 7; s > 1 && n < c;) a = a << 6 | e[n++] & 63, s--;
			if (s > 1) {
				l[r++] = 65533;
				continue;
			}
			a < 65536 ? l[r++] = a : (a -= 65536, l[r++] = 55296 | a >> 10 & 1023, l[r++] = 56320 | a & 1023);
		}
		return o(l, r);
	}, e.utf8border = function(e, t) {
		var n;
		for (t ||= e.length, t > e.length && (t = e.length), n = t - 1; n >= 0 && (e[n] & 192) == 128;) n--;
		return n < 0 || n === 0 ? t : n + i[e[n]] > t ? n : t;
	};
})), X = /* @__PURE__ */ _(((e, t) => {
	function n() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	t.exports = n;
})), he = /* @__PURE__ */ _(((e) => {
	var t = me(), n = pe(), r = Y(), i = J(), a = X(), o = Object.prototype.toString, s = 0, c = 4, l = 0, u = 1, d = 2, f = -1, p = 0, m = 8;
	function h(e) {
		if (!(this instanceof h)) return new h(e);
		this.options = n.assign({
			level: f,
			method: m,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: p,
			to: ""
		}, e || {});
		var s = this.options;
		s.raw && s.windowBits > 0 ? s.windowBits = -s.windowBits : s.gzip && s.windowBits > 0 && s.windowBits < 16 && (s.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new a(), this.strm.avail_out = 0;
		var c = t.deflateInit2(this.strm, s.level, s.method, s.windowBits, s.memLevel, s.strategy);
		if (c !== l) throw Error(i[c]);
		if (s.header && t.deflateSetHeader(this.strm, s.header), s.dictionary) {
			var u = typeof s.dictionary == "string" ? r.string2buf(s.dictionary) : o.call(s.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(s.dictionary) : s.dictionary;
			if (c = t.deflateSetDictionary(this.strm, u), c !== l) throw Error(i[c]);
			this._dict_set = !0;
		}
	}
	h.prototype.push = function(e, i) {
		var a = this.strm, f = this.options.chunkSize, p, m;
		if (this.ended) return !1;
		m = i === ~~i ? i : i === !0 ? c : s, typeof e == "string" ? a.input = r.string2buf(e) : o.call(e) === "[object ArrayBuffer]" ? a.input = new Uint8Array(e) : a.input = e, a.next_in = 0, a.avail_in = a.input.length;
		do {
			if (a.avail_out === 0 && (a.output = new n.Buf8(f), a.next_out = 0, a.avail_out = f), p = t.deflate(a, m), p !== u && p !== l) return this.onEnd(p), this.ended = !0, !1;
			(a.avail_out === 0 || a.avail_in === 0 && (m === c || m === d)) && (this.options.to === "string" ? this.onData(r.buf2binstring(n.shrinkBuf(a.output, a.next_out))) : this.onData(n.shrinkBuf(a.output, a.next_out)));
		} while ((a.avail_in > 0 || a.avail_out === 0) && p !== u);
		return m === c ? (p = t.deflateEnd(this.strm), this.onEnd(p), this.ended = !0, p === l) : m === d ? (this.onEnd(l), a.avail_out = 0, !0) : !0;
	}, h.prototype.onData = function(e) {
		this.chunks.push(e);
	}, h.prototype.onEnd = function(e) {
		e === l && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function g(e, t) {
		var n = new h(t);
		if (n.push(e, !0), n.err) throw n.msg || i[n.err];
		return n.result;
	}
	function _(e, t) {
		return t ||= {}, t.raw = !0, g(e, t);
	}
	function v(e, t) {
		return t ||= {}, t.gzip = !0, g(e, t);
	}
	e.Deflate = h, e.deflate = g, e.deflateRaw = _, e.gzip = v;
})), ge = /* @__PURE__ */ _(((e, t) => {
	var n = 30, r = 12;
	t.exports = function(e, t) {
		var i = e.state, a = e.next_in, o, s, c, l, u, d, f, p, m, h, g, _, v, ee, y, b, x, S, C, w, T, E = e.input, D;
		o = a + (e.avail_in - 5), s = e.next_out, D = e.output, c = s - (t - e.avail_out), l = s + (e.avail_out - 257), u = i.dmax, d = i.wsize, f = i.whave, p = i.wnext, m = i.window, h = i.hold, g = i.bits, _ = i.lencode, v = i.distcode, ee = (1 << i.lenbits) - 1, y = (1 << i.distbits) - 1;
		top: do {
			g < 15 && (h += E[a++] << g, g += 8, h += E[a++] << g, g += 8), b = _[h & ee];
			dolen: for (;;) {
				if (x = b >>> 24, h >>>= x, g -= x, x = b >>> 16 & 255, x === 0) D[s++] = b & 65535;
				else if (x & 16) {
					S = b & 65535, x &= 15, x && (g < x && (h += E[a++] << g, g += 8), S += h & (1 << x) - 1, h >>>= x, g -= x), g < 15 && (h += E[a++] << g, g += 8, h += E[a++] << g, g += 8), b = v[h & y];
					dodist: for (;;) {
						if (x = b >>> 24, h >>>= x, g -= x, x = b >>> 16 & 255, x & 16) {
							if (C = b & 65535, x &= 15, g < x && (h += E[a++] << g, g += 8, g < x && (h += E[a++] << g, g += 8)), C += h & (1 << x) - 1, C > u) {
								e.msg = "invalid distance too far back", i.mode = n;
								break top;
							}
							if (h >>>= x, g -= x, x = s - c, C > x) {
								if (x = C - x, x > f && i.sane) {
									e.msg = "invalid distance too far back", i.mode = n;
									break top;
								}
								if (w = 0, T = m, p === 0) {
									if (w += d - x, x < S) {
										S -= x;
										do
											D[s++] = m[w++];
										while (--x);
										w = s - C, T = D;
									}
								} else if (p < x) {
									if (w += d + p - x, x -= p, x < S) {
										S -= x;
										do
											D[s++] = m[w++];
										while (--x);
										if (w = 0, p < S) {
											x = p, S -= x;
											do
												D[s++] = m[w++];
											while (--x);
											w = s - C, T = D;
										}
									}
								} else if (w += p - x, x < S) {
									S -= x;
									do
										D[s++] = m[w++];
									while (--x);
									w = s - C, T = D;
								}
								for (; S > 2;) D[s++] = T[w++], D[s++] = T[w++], D[s++] = T[w++], S -= 3;
								S && (D[s++] = T[w++], S > 1 && (D[s++] = T[w++]));
							} else {
								w = s - C;
								do
									D[s++] = D[w++], D[s++] = D[w++], D[s++] = D[w++], S -= 3;
								while (S > 2);
								S && (D[s++] = D[w++], S > 1 && (D[s++] = D[w++]));
							}
						} else if (x & 64) {
							e.msg = "invalid distance code", i.mode = n;
							break top;
						} else {
							b = v[(b & 65535) + (h & (1 << x) - 1)];
							continue dodist;
						}
						break;
					}
				} else if (!(x & 64)) {
					b = _[(b & 65535) + (h & (1 << x) - 1)];
					continue dolen;
				} else if (x & 32) {
					i.mode = r;
					break top;
				} else {
					e.msg = "invalid literal/length code", i.mode = n;
					break top;
				}
				break;
			}
		} while (a < o && s < l);
		S = g >> 3, a -= S, g -= S << 3, h &= (1 << g) - 1, e.next_in = a, e.next_out = s, e.avail_in = a < o ? 5 + (o - a) : 5 - (a - o), e.avail_out = s < l ? 257 + (l - s) : 257 - (s - l), i.hold = h, i.bits = g;
	};
})), Z = /* @__PURE__ */ _(((e, t) => {
	var n = pe(), r = 15, i = 852, a = 592, o = 0, s = 1, c = 2, l = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], u = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], d = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], f = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	t.exports = function(e, t, p, m, h, g, _, v) {
		var ee = v.bits, y = 0, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, D = 0, O = 0, k, A, j, M, N, te = null, ne = 0, re, P = new n.Buf16(r + 1), ie = new n.Buf16(r + 1), F = null, ae = 0, oe, I, L;
		for (y = 0; y <= r; y++) P[y] = 0;
		for (b = 0; b < m; b++) P[t[p + b]]++;
		for (C = ee, S = r; S >= 1 && P[S] === 0; S--);
		if (C > S && (C = S), S === 0) return h[g++] = 20971520, h[g++] = 20971520, v.bits = 1, 0;
		for (x = 1; x < S && P[x] === 0; x++);
		for (C < x && (C = x), E = 1, y = 1; y <= r; y++) if (E <<= 1, E -= P[y], E < 0) return -1;
		if (E > 0 && (e === o || S !== 1)) return -1;
		for (ie[1] = 0, y = 1; y < r; y++) ie[y + 1] = ie[y] + P[y];
		for (b = 0; b < m; b++) t[p + b] !== 0 && (_[ie[t[p + b]]++] = b);
		if (e === o ? (te = F = _, re = 19) : e === s ? (te = l, ne -= 257, F = u, ae -= 257, re = 256) : (te = d, F = f, re = -1), O = 0, b = 0, y = x, N = g, w = C, T = 0, j = -1, D = 1 << C, M = D - 1, e === s && D > i || e === c && D > a) return 1;
		for (;;) {
			oe = y - T, _[b] < re ? (I = 0, L = _[b]) : _[b] > re ? (I = F[ae + _[b]], L = te[ne + _[b]]) : (I = 96, L = 0), k = 1 << y - T, A = 1 << w, x = A;
			do
				A -= k, h[N + (O >> T) + A] = oe << 24 | I << 16 | L | 0;
			while (A !== 0);
			for (k = 1 << y - 1; O & k;) k >>= 1;
			if (k === 0 ? O = 0 : (O &= k - 1, O += k), b++, --P[y] === 0) {
				if (y === S) break;
				y = t[p + _[b]];
			}
			if (y > C && (O & M) !== j) {
				for (T === 0 && (T = C), N += x, w = y - T, E = 1 << w; w + T < S && (E -= P[w + T], !(E <= 0));) w++, E <<= 1;
				if (D += 1 << w, e === s && D > i || e === c && D > a) return 1;
				j = O & M, h[j] = C << 24 | w << 16 | N - g | 0;
			}
		}
		return O !== 0 && (h[N + O] = y - T << 24 | 4194304), v.bits = C, 0;
	};
})), Q = /* @__PURE__ */ _(((e) => {
	var t = pe(), n = K(), r = q(), i = ge(), a = Z(), o = 0, s = 1, c = 2, l = 4, u = 5, d = 6, f = 0, p = 1, m = 2, h = -2, g = -3, _ = -4, v = -5, ee = 8, y = 1, b = 2, x = 3, S = 4, C = 5, w = 6, T = 7, E = 8, D = 9, O = 10, k = 11, A = 12, j = 13, M = 14, N = 15, te = 16, ne = 17, re = 18, P = 19, ie = 20, F = 21, ae = 22, oe = 23, I = 24, L = 25, R = 26, z = 27, se = 28, ce = 29, B = 30, le = 31, ue = 32, V = 852, H = 592, U = 15;
	function de(e) {
		return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
	}
	function fe() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new t.Buf16(320), this.work = new t.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function W(e) {
		var n;
		return !e || !e.state ? h : (n = e.state, e.total_in = e.total_out = n.total = 0, e.msg = "", n.wrap && (e.adler = n.wrap & 1), n.mode = y, n.last = 0, n.havedict = 0, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new t.Buf32(V), n.distcode = n.distdyn = new t.Buf32(H), n.sane = 1, n.back = -1, f);
	}
	function G(e) {
		var t;
		return !e || !e.state ? h : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, W(e));
	}
	function J(e, t) {
		var n, r;
		return !e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? h : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, G(e));
	}
	function me(e, t) {
		var n, r;
		return e ? (r = new fe(), e.state = r, r.window = null, n = J(e, t), n !== f && (e.state = null), n) : h;
	}
	function Y(e) {
		return me(e, U);
	}
	var X = !0, he, Q;
	function _e(e) {
		if (X) {
			var n;
			for (he = new t.Buf32(512), Q = new t.Buf32(32), n = 0; n < 144;) e.lens[n++] = 8;
			for (; n < 256;) e.lens[n++] = 9;
			for (; n < 280;) e.lens[n++] = 7;
			for (; n < 288;) e.lens[n++] = 8;
			for (a(s, e.lens, 0, 288, he, 0, e.work, { bits: 9 }), n = 0; n < 32;) e.lens[n++] = 5;
			a(c, e.lens, 0, 32, Q, 0, e.work, { bits: 5 }), X = !1;
		}
		e.lencode = he, e.lenbits = 9, e.distcode = Q, e.distbits = 5;
	}
	function ve(e, n, r, i) {
		var a, o = e.state;
		return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new t.Buf8(o.wsize)), i >= o.wsize ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (a = o.wsize - o.wnext, a > i && (a = i), t.arraySet(o.window, n, r - i, a, o.wnext), i -= a, i ? (t.arraySet(o.window, n, r - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
	}
	function ye(e, V) {
		var H, U, fe, W, pe, G, K, q, J, me, Y, X, he, ge, Z = 0, Q, ye, be, xe, Se, Ce, $, we, Te = new t.Buf8(4), Ee, De, Oe = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) return h;
		H = e.state, H.mode === A && (H.mode = j), pe = e.next_out, fe = e.output, K = e.avail_out, W = e.next_in, U = e.input, G = e.avail_in, q = H.hold, J = H.bits, me = G, Y = K, we = f;
		inf_leave: for (;;) switch (H.mode) {
			case y:
				if (H.wrap === 0) {
					H.mode = j;
					break;
				}
				for (; J < 16;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if (H.wrap & 2 && q === 35615) {
					H.check = 0, Te[0] = q & 255, Te[1] = q >>> 8 & 255, H.check = r(H.check, Te, 2, 0), q = 0, J = 0, H.mode = b;
					break;
				}
				if (H.flags = 0, H.head && (H.head.done = !1), !(H.wrap & 1) || (((q & 255) << 8) + (q >> 8)) % 31) {
					e.msg = "incorrect header check", H.mode = B;
					break;
				}
				if ((q & 15) !== ee) {
					e.msg = "unknown compression method", H.mode = B;
					break;
				}
				if (q >>>= 4, J -= 4, $ = (q & 15) + 8, H.wbits === 0) H.wbits = $;
				else if ($ > H.wbits) {
					e.msg = "invalid window size", H.mode = B;
					break;
				}
				H.dmax = 1 << $, e.adler = H.check = 1, H.mode = q & 512 ? O : A, q = 0, J = 0;
				break;
			case b:
				for (; J < 16;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if (H.flags = q, (H.flags & 255) !== ee) {
					e.msg = "unknown compression method", H.mode = B;
					break;
				}
				if (H.flags & 57344) {
					e.msg = "unknown header flags set", H.mode = B;
					break;
				}
				H.head && (H.head.text = q >> 8 & 1), H.flags & 512 && (Te[0] = q & 255, Te[1] = q >>> 8 & 255, H.check = r(H.check, Te, 2, 0)), q = 0, J = 0, H.mode = x;
			case x:
				for (; J < 32;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				H.head && (H.head.time = q), H.flags & 512 && (Te[0] = q & 255, Te[1] = q >>> 8 & 255, Te[2] = q >>> 16 & 255, Te[3] = q >>> 24 & 255, H.check = r(H.check, Te, 4, 0)), q = 0, J = 0, H.mode = S;
			case S:
				for (; J < 16;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				H.head && (H.head.xflags = q & 255, H.head.os = q >> 8), H.flags & 512 && (Te[0] = q & 255, Te[1] = q >>> 8 & 255, H.check = r(H.check, Te, 2, 0)), q = 0, J = 0, H.mode = C;
			case C:
				if (H.flags & 1024) {
					for (; J < 16;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					H.length = q, H.head && (H.head.extra_len = q), H.flags & 512 && (Te[0] = q & 255, Te[1] = q >>> 8 & 255, H.check = r(H.check, Te, 2, 0)), q = 0, J = 0;
				} else H.head && (H.head.extra = null);
				H.mode = w;
			case w:
				if (H.flags & 1024 && (X = H.length, X > G && (X = G), X && (H.head && ($ = H.head.extra_len - H.length, H.head.extra || (H.head.extra = Array(H.head.extra_len)), t.arraySet(H.head.extra, U, W, X, $)), H.flags & 512 && (H.check = r(H.check, U, X, W)), G -= X, W += X, H.length -= X), H.length)) break inf_leave;
				H.length = 0, H.mode = T;
			case T:
				if (H.flags & 2048) {
					if (G === 0) break inf_leave;
					X = 0;
					do
						$ = U[W + X++], H.head && $ && H.length < 65536 && (H.head.name += String.fromCharCode($));
					while ($ && X < G);
					if (H.flags & 512 && (H.check = r(H.check, U, X, W)), G -= X, W += X, $) break inf_leave;
				} else H.head && (H.head.name = null);
				H.length = 0, H.mode = E;
			case E:
				if (H.flags & 4096) {
					if (G === 0) break inf_leave;
					X = 0;
					do
						$ = U[W + X++], H.head && $ && H.length < 65536 && (H.head.comment += String.fromCharCode($));
					while ($ && X < G);
					if (H.flags & 512 && (H.check = r(H.check, U, X, W)), G -= X, W += X, $) break inf_leave;
				} else H.head && (H.head.comment = null);
				H.mode = D;
			case D:
				if (H.flags & 512) {
					for (; J < 16;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					if (q !== (H.check & 65535)) {
						e.msg = "header crc mismatch", H.mode = B;
						break;
					}
					q = 0, J = 0;
				}
				H.head && (H.head.hcrc = H.flags >> 9 & 1, H.head.done = !0), e.adler = H.check = 0, H.mode = A;
				break;
			case O:
				for (; J < 32;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				e.adler = H.check = de(q), q = 0, J = 0, H.mode = k;
			case k:
				if (H.havedict === 0) return e.next_out = pe, e.avail_out = K, e.next_in = W, e.avail_in = G, H.hold = q, H.bits = J, m;
				e.adler = H.check = 1, H.mode = A;
			case A: if (V === u || V === d) break inf_leave;
			case j:
				if (H.last) {
					q >>>= J & 7, J -= J & 7, H.mode = z;
					break;
				}
				for (; J < 3;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				switch (H.last = q & 1, q >>>= 1, --J, q & 3) {
					case 0:
						H.mode = M;
						break;
					case 1:
						if (_e(H), H.mode = ie, V === d) {
							q >>>= 2, J -= 2;
							break inf_leave;
						}
						break;
					case 2:
						H.mode = ne;
						break;
					case 3: e.msg = "invalid block type", H.mode = B;
				}
				q >>>= 2, J -= 2;
				break;
			case M:
				for (q >>>= J & 7, J -= J & 7; J < 32;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if ((q & 65535) != (q >>> 16 ^ 65535)) {
					e.msg = "invalid stored block lengths", H.mode = B;
					break;
				}
				if (H.length = q & 65535, q = 0, J = 0, H.mode = N, V === d) break inf_leave;
			case N: H.mode = te;
			case te:
				if (X = H.length, X) {
					if (X > G && (X = G), X > K && (X = K), X === 0) break inf_leave;
					t.arraySet(fe, U, W, X, pe), G -= X, W += X, K -= X, pe += X, H.length -= X;
					break;
				}
				H.mode = A;
				break;
			case ne:
				for (; J < 14;) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if (H.nlen = (q & 31) + 257, q >>>= 5, J -= 5, H.ndist = (q & 31) + 1, q >>>= 5, J -= 5, H.ncode = (q & 15) + 4, q >>>= 4, J -= 4, H.nlen > 286 || H.ndist > 30) {
					e.msg = "too many length or distance symbols", H.mode = B;
					break;
				}
				H.have = 0, H.mode = re;
			case re:
				for (; H.have < H.ncode;) {
					for (; J < 3;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					H.lens[Oe[H.have++]] = q & 7, q >>>= 3, J -= 3;
				}
				for (; H.have < 19;) H.lens[Oe[H.have++]] = 0;
				if (H.lencode = H.lendyn, H.lenbits = 7, Ee = { bits: H.lenbits }, we = a(o, H.lens, 0, 19, H.lencode, 0, H.work, Ee), H.lenbits = Ee.bits, we) {
					e.msg = "invalid code lengths set", H.mode = B;
					break;
				}
				H.have = 0, H.mode = P;
			case P:
				for (; H.have < H.nlen + H.ndist;) {
					for (; Z = H.lencode[q & (1 << H.lenbits) - 1], Q = Z >>> 24, ye = Z >>> 16 & 255, be = Z & 65535, !(Q <= J);) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					if (be < 16) q >>>= Q, J -= Q, H.lens[H.have++] = be;
					else {
						if (be === 16) {
							for (De = Q + 2; J < De;) {
								if (G === 0) break inf_leave;
								G--, q += U[W++] << J, J += 8;
							}
							if (q >>>= Q, J -= Q, H.have === 0) {
								e.msg = "invalid bit length repeat", H.mode = B;
								break;
							}
							$ = H.lens[H.have - 1], X = 3 + (q & 3), q >>>= 2, J -= 2;
						} else if (be === 17) {
							for (De = Q + 3; J < De;) {
								if (G === 0) break inf_leave;
								G--, q += U[W++] << J, J += 8;
							}
							q >>>= Q, J -= Q, $ = 0, X = 3 + (q & 7), q >>>= 3, J -= 3;
						} else {
							for (De = Q + 7; J < De;) {
								if (G === 0) break inf_leave;
								G--, q += U[W++] << J, J += 8;
							}
							q >>>= Q, J -= Q, $ = 0, X = 11 + (q & 127), q >>>= 7, J -= 7;
						}
						if (H.have + X > H.nlen + H.ndist) {
							e.msg = "invalid bit length repeat", H.mode = B;
							break;
						}
						for (; X--;) H.lens[H.have++] = $;
					}
				}
				if (H.mode === B) break;
				if (H.lens[256] === 0) {
					e.msg = "invalid code -- missing end-of-block", H.mode = B;
					break;
				}
				if (H.lenbits = 9, Ee = { bits: H.lenbits }, we = a(s, H.lens, 0, H.nlen, H.lencode, 0, H.work, Ee), H.lenbits = Ee.bits, we) {
					e.msg = "invalid literal/lengths set", H.mode = B;
					break;
				}
				if (H.distbits = 6, H.distcode = H.distdyn, Ee = { bits: H.distbits }, we = a(c, H.lens, H.nlen, H.ndist, H.distcode, 0, H.work, Ee), H.distbits = Ee.bits, we) {
					e.msg = "invalid distances set", H.mode = B;
					break;
				}
				if (H.mode = ie, V === d) break inf_leave;
			case ie: H.mode = F;
			case F:
				if (G >= 6 && K >= 258) {
					e.next_out = pe, e.avail_out = K, e.next_in = W, e.avail_in = G, H.hold = q, H.bits = J, i(e, Y), pe = e.next_out, fe = e.output, K = e.avail_out, W = e.next_in, U = e.input, G = e.avail_in, q = H.hold, J = H.bits, H.mode === A && (H.back = -1);
					break;
				}
				for (H.back = 0; Z = H.lencode[q & (1 << H.lenbits) - 1], Q = Z >>> 24, ye = Z >>> 16 & 255, be = Z & 65535, !(Q <= J);) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if (ye && !(ye & 240)) {
					for (xe = Q, Se = ye, Ce = be; Z = H.lencode[Ce + ((q & (1 << xe + Se) - 1) >> xe)], Q = Z >>> 24, ye = Z >>> 16 & 255, be = Z & 65535, !(xe + Q <= J);) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					q >>>= xe, J -= xe, H.back += xe;
				}
				if (q >>>= Q, J -= Q, H.back += Q, H.length = be, ye === 0) {
					H.mode = R;
					break;
				}
				if (ye & 32) {
					H.back = -1, H.mode = A;
					break;
				}
				if (ye & 64) {
					e.msg = "invalid literal/length code", H.mode = B;
					break;
				}
				H.extra = ye & 15, H.mode = ae;
			case ae:
				if (H.extra) {
					for (De = H.extra; J < De;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					H.length += q & (1 << H.extra) - 1, q >>>= H.extra, J -= H.extra, H.back += H.extra;
				}
				H.was = H.length, H.mode = oe;
			case oe:
				for (; Z = H.distcode[q & (1 << H.distbits) - 1], Q = Z >>> 24, ye = Z >>> 16 & 255, be = Z & 65535, !(Q <= J);) {
					if (G === 0) break inf_leave;
					G--, q += U[W++] << J, J += 8;
				}
				if (!(ye & 240)) {
					for (xe = Q, Se = ye, Ce = be; Z = H.distcode[Ce + ((q & (1 << xe + Se) - 1) >> xe)], Q = Z >>> 24, ye = Z >>> 16 & 255, be = Z & 65535, !(xe + Q <= J);) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					q >>>= xe, J -= xe, H.back += xe;
				}
				if (q >>>= Q, J -= Q, H.back += Q, ye & 64) {
					e.msg = "invalid distance code", H.mode = B;
					break;
				}
				H.offset = be, H.extra = ye & 15, H.mode = I;
			case I:
				if (H.extra) {
					for (De = H.extra; J < De;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					H.offset += q & (1 << H.extra) - 1, q >>>= H.extra, J -= H.extra, H.back += H.extra;
				}
				if (H.offset > H.dmax) {
					e.msg = "invalid distance too far back", H.mode = B;
					break;
				}
				H.mode = L;
			case L:
				if (K === 0) break inf_leave;
				if (X = Y - K, H.offset > X) {
					if (X = H.offset - X, X > H.whave && H.sane) {
						e.msg = "invalid distance too far back", H.mode = B;
						break;
					}
					X > H.wnext ? (X -= H.wnext, he = H.wsize - X) : he = H.wnext - X, X > H.length && (X = H.length), ge = H.window;
				} else ge = fe, he = pe - H.offset, X = H.length;
				X > K && (X = K), K -= X, H.length -= X;
				do
					fe[pe++] = ge[he++];
				while (--X);
				H.length === 0 && (H.mode = F);
				break;
			case R:
				if (K === 0) break inf_leave;
				fe[pe++] = H.length, K--, H.mode = F;
				break;
			case z:
				if (H.wrap) {
					for (; J < 32;) {
						if (G === 0) break inf_leave;
						G--, q |= U[W++] << J, J += 8;
					}
					if (Y -= K, e.total_out += Y, H.total += Y, Y && (e.adler = H.check = H.flags ? r(H.check, fe, Y, pe - Y) : n(H.check, fe, Y, pe - Y)), Y = K, (H.flags ? q : de(q)) !== H.check) {
						e.msg = "incorrect data check", H.mode = B;
						break;
					}
					q = 0, J = 0;
				}
				H.mode = se;
			case se:
				if (H.wrap && H.flags) {
					for (; J < 32;) {
						if (G === 0) break inf_leave;
						G--, q += U[W++] << J, J += 8;
					}
					if (q !== (H.total & 4294967295)) {
						e.msg = "incorrect length check", H.mode = B;
						break;
					}
					q = 0, J = 0;
				}
				H.mode = ce;
			case ce:
				we = p;
				break inf_leave;
			case B:
				we = g;
				break inf_leave;
			case le: return _;
			case ue:
			default: return h;
		}
		return e.next_out = pe, e.avail_out = K, e.next_in = W, e.avail_in = G, H.hold = q, H.bits = J, (H.wsize || Y !== e.avail_out && H.mode < B && (H.mode < z || V !== l)) && ve(e, e.output, e.next_out, Y - e.avail_out) ? (H.mode = le, _) : (me -= e.avail_in, Y -= e.avail_out, e.total_in += me, e.total_out += Y, H.total += Y, H.wrap && Y && (e.adler = H.check = H.flags ? r(H.check, fe, Y, e.next_out - Y) : n(H.check, fe, Y, e.next_out - Y)), e.data_type = H.bits + (H.last ? 64 : 0) + (H.mode === A ? 128 : 0) + (H.mode === ie || H.mode === N ? 256 : 0), (me === 0 && Y === 0 || V === l) && we === f && (we = v), we);
	}
	function be(e) {
		if (!e || !e.state) return h;
		var t = e.state;
		return t.window &&= null, e.state = null, f;
	}
	function xe(e, t) {
		var n;
		return !e || !e.state || (n = e.state, !(n.wrap & 2)) ? h : (n.head = t, t.done = !1, f);
	}
	function Se(e, t) {
		var r = t.length, i, a, o;
		return !e || !e.state || (i = e.state, i.wrap !== 0 && i.mode !== k) ? h : i.mode === k && (a = 1, a = n(a, t, r, 0), a !== i.check) ? g : (o = ve(e, t, r, r), o ? (i.mode = le, _) : (i.havedict = 1, f));
	}
	e.inflateReset = G, e.inflateReset2 = J, e.inflateResetKeep = W, e.inflateInit = Y, e.inflateInit2 = me, e.inflate = ye, e.inflateEnd = be, e.inflateGetHeader = xe, e.inflateSetDictionary = Se, e.inflateInfo = "pako inflate (from Nodeca project)";
})), _e = /* @__PURE__ */ _(((e, t) => {
	t.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), ve = /* @__PURE__ */ _(((e, t) => {
	function n() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	t.exports = n;
})), ye = /* @__PURE__ */ _(((e) => {
	var t = Q(), n = pe(), r = Y(), i = _e(), a = J(), o = X(), s = ve(), c = Object.prototype.toString;
	function l(e) {
		if (!(this instanceof l)) return new l(e);
		this.options = n.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, e || {});
		var u = this.options;
		u.raw && u.windowBits >= 0 && u.windowBits < 16 && (u.windowBits = -u.windowBits, u.windowBits === 0 && (u.windowBits = -15)), u.windowBits >= 0 && u.windowBits < 16 && !(e && e.windowBits) && (u.windowBits += 32), u.windowBits > 15 && u.windowBits < 48 && (u.windowBits & 15 || (u.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var d = t.inflateInit2(this.strm, u.windowBits);
		if (d !== i.Z_OK || (this.header = new s(), t.inflateGetHeader(this.strm, this.header), u.dictionary && (typeof u.dictionary == "string" ? u.dictionary = r.string2buf(u.dictionary) : c.call(u.dictionary) === "[object ArrayBuffer]" && (u.dictionary = new Uint8Array(u.dictionary)), u.raw && (d = t.inflateSetDictionary(this.strm, u.dictionary), d !== i.Z_OK)))) throw Error(a[d]);
	}
	l.prototype.push = function(e, a) {
		var o = this.strm, s = this.options.chunkSize, l = this.options.dictionary, u, d, f, p, m, h = !1;
		if (this.ended) return !1;
		d = a === ~~a ? a : a === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, typeof e == "string" ? o.input = r.binstring2buf(e) : c.call(e) === "[object ArrayBuffer]" ? o.input = new Uint8Array(e) : o.input = e, o.next_in = 0, o.avail_in = o.input.length;
		do {
			if (o.avail_out === 0 && (o.output = new n.Buf8(s), o.next_out = 0, o.avail_out = s), u = t.inflate(o, i.Z_NO_FLUSH), u === i.Z_NEED_DICT && l && (u = t.inflateSetDictionary(this.strm, l)), u === i.Z_BUF_ERROR && h === !0 && (u = i.Z_OK, h = !1), u !== i.Z_STREAM_END && u !== i.Z_OK) return this.onEnd(u), this.ended = !0, !1;
			o.next_out && (o.avail_out === 0 || u === i.Z_STREAM_END || o.avail_in === 0 && (d === i.Z_FINISH || d === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (f = r.utf8border(o.output, o.next_out), p = o.next_out - f, m = r.buf2string(o.output, f), o.next_out = p, o.avail_out = s - p, p && n.arraySet(o.output, o.output, f, p, 0), this.onData(m)) : this.onData(n.shrinkBuf(o.output, o.next_out))), o.avail_in === 0 && o.avail_out === 0 && (h = !0);
		} while ((o.avail_in > 0 || o.avail_out === 0) && u !== i.Z_STREAM_END);
		return u === i.Z_STREAM_END && (d = i.Z_FINISH), d === i.Z_FINISH ? (u = t.inflateEnd(this.strm), this.onEnd(u), this.ended = !0, u === i.Z_OK) : d === i.Z_SYNC_FLUSH ? (this.onEnd(i.Z_OK), o.avail_out = 0, !0) : !0;
	}, l.prototype.onData = function(e) {
		this.chunks.push(e);
	}, l.prototype.onEnd = function(e) {
		e === i.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function u(e, t) {
		var n = new l(t);
		if (n.push(e, !0), n.err) throw n.msg || a[n.err];
		return n.result;
	}
	function d(e, t) {
		return t ||= {}, t.raw = !0, u(e, t);
	}
	e.Inflate = l, e.inflate = u, e.inflateRaw = d, e.ungzip = u;
})), be = /* @__PURE__ */ _(((e, t) => {
	var n = pe().assign, r = he(), i = ye(), a = _e(), o = {};
	n(o, r, i, a), t.exports = o;
})), xe = /* @__PURE__ */ _(((e) => {
	var t = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", n = be(), r = R(), i = z(), a = t ? "uint8array" : "array";
	e.magic = "\b\0";
	function o(e, t) {
		i.call(this, "FlateWorker/" + e), this._pako = null, this._pakoAction = e, this._pakoOptions = t, this.meta = {};
	}
	r.inherits(o, i), o.prototype.processChunk = function(e) {
		this.meta = e.meta, this._pako === null && this._createPako(), this._pako.push(r.transformTo(a, e.data), !1);
	}, o.prototype.flush = function() {
		i.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
	}, o.prototype.cleanUp = function() {
		i.prototype.cleanUp.call(this), this._pako = null;
	}, o.prototype._createPako = function() {
		this._pako = new n[this._pakoAction]({
			raw: !0,
			level: this._pakoOptions.level || -1
		});
		var e = this;
		this._pako.onData = function(t) {
			e.push({
				data: t,
				meta: e.meta
			});
		};
	}, e.compressWorker = function(e) {
		return new o("Deflate", e);
	}, e.uncompressWorker = function() {
		return new o("Inflate", {});
	};
})), Se = /* @__PURE__ */ _(((e) => {
	var t = z();
	e.STORE = {
		magic: "\0\0",
		compressWorker: function() {
			return new t("STORE compression");
		},
		uncompressWorker: function() {
			return new t("STORE decompression");
		}
	}, e.DEFLATE = xe();
})), Ce = /* @__PURE__ */ _(((e) => {
	e.LOCAL_FILE_HEADER = "PK", e.CENTRAL_FILE_HEADER = "PK", e.CENTRAL_DIRECTORY_END = "PK", e.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", e.ZIP64_CENTRAL_DIRECTORY_END = "PK", e.DATA_DESCRIPTOR = "PK\x07\b";
})), $ = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = z(), i = se(), a = H(), o = Ce(), s = function(e, t) {
		var n = "", r;
		for (r = 0; r < t; r++) n += String.fromCharCode(e & 255), e >>>= 8;
		return n;
	}, c = function(e, t) {
		var n = e;
		return e || (n = t ? 16893 : 33204), (n & 65535) << 16;
	}, l = function(e) {
		return (e || 0) & 63;
	}, u = function(e, t, r, u, d, f) {
		var p = e.file, m = e.compression, h = f !== i.utf8encode, g = n.transformTo("string", f(p.name)), _ = n.transformTo("string", i.utf8encode(p.name)), v = p.comment, ee = n.transformTo("string", f(v)), y = n.transformTo("string", i.utf8encode(v)), b = _.length !== p.name.length, x = y.length !== v.length, S, C, w = "", T = "", E = "", D = p.dir, O = p.date, k = {
			crc32: 0,
			compressedSize: 0,
			uncompressedSize: 0
		};
		(!t || r) && (k.crc32 = e.crc32, k.compressedSize = e.compressedSize, k.uncompressedSize = e.uncompressedSize);
		var A = 0;
		t && (A |= 8), !h && (b || x) && (A |= 2048);
		var j = 0, M = 0;
		D && (j |= 16), d === "UNIX" ? (M = 798, j |= c(p.unixPermissions, D)) : (M = 20, j |= l(p.dosPermissions, D)), S = O.getUTCHours(), S <<= 6, S |= O.getUTCMinutes(), S <<= 5, S |= O.getUTCSeconds() / 2, C = O.getUTCFullYear() - 1980, C <<= 4, C |= O.getUTCMonth() + 1, C <<= 5, C |= O.getUTCDate(), b && (T = s(1, 1) + s(a(g), 4) + _, w += "up" + s(T.length, 2) + T), x && (E = s(1, 1) + s(a(ee), 4) + y, w += "uc" + s(E.length, 2) + E);
		var N = "";
		return N += "\n\0", N += s(A, 2), N += m.magic, N += s(S, 2), N += s(C, 2), N += s(k.crc32, 4), N += s(k.compressedSize, 4), N += s(k.uncompressedSize, 4), N += s(g.length, 2), N += s(w.length, 2), {
			fileRecord: o.LOCAL_FILE_HEADER + N + g + w,
			dirRecord: o.CENTRAL_FILE_HEADER + s(M, 2) + N + s(ee.length, 2) + "\0\0\0\0" + s(j, 4) + s(u, 4) + g + w + ee
		};
	}, d = function(e, t, r, i, a) {
		var c = "", l = n.transformTo("string", a(i));
		return c = o.CENTRAL_DIRECTORY_END + "\0\0\0\0" + s(e, 2) + s(e, 2) + s(t, 4) + s(r, 4) + s(l.length, 2) + l, c;
	}, f = function(e) {
		var t = "";
		return t = o.DATA_DESCRIPTOR + s(e.crc32, 4) + s(e.compressedSize, 4) + s(e.uncompressedSize, 4), t;
	};
	function p(e, t, n, i) {
		r.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t, this.zipPlatform = n, this.encodeFileName = i, this.streamFiles = e, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
	}
	n.inherits(p, r), p.prototype.push = function(e) {
		var t = e.meta.percent || 0, n = this.entriesCount, i = this._sources.length;
		this.accumulate ? this.contentBuffer.push(e) : (this.bytesWritten += e.data.length, r.prototype.push.call(this, {
			data: e.data,
			meta: {
				currentFile: this.currentFile,
				percent: n ? (t + 100 * (n - i - 1)) / n : 100
			}
		}));
	}, p.prototype.openedSource = function(e) {
		this.currentSourceOffset = this.bytesWritten, this.currentFile = e.file.name;
		var t = this.streamFiles && !e.file.dir;
		if (t) {
			var n = u(e, t, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
			this.push({
				data: n.fileRecord,
				meta: { percent: 0 }
			});
		} else this.accumulate = !0;
	}, p.prototype.closedSource = function(e) {
		this.accumulate = !1;
		var t = this.streamFiles && !e.file.dir, n = u(e, t, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
		if (this.dirRecords.push(n.dirRecord), t) this.push({
			data: f(e),
			meta: { percent: 100 }
		});
		else for (this.push({
			data: n.fileRecord,
			meta: { percent: 0 }
		}); this.contentBuffer.length;) this.push(this.contentBuffer.shift());
		this.currentFile = null;
	}, p.prototype.flush = function() {
		for (var e = this.bytesWritten, t = 0; t < this.dirRecords.length; t++) this.push({
			data: this.dirRecords[t],
			meta: { percent: 100 }
		});
		var n = this.bytesWritten - e, r = d(this.dirRecords.length, n, e, this.zipComment, this.encodeFileName);
		this.push({
			data: r,
			meta: { percent: 100 }
		});
	}, p.prototype.prepareNextSource = function() {
		this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
	}, p.prototype.registerPrevious = function(e) {
		this._sources.push(e);
		var t = this;
		return e.on("data", function(e) {
			t.processChunk(e);
		}), e.on("end", function() {
			t.closedSource(t.previous.streamInfo), t._sources.length ? t.prepareNextSource() : t.end();
		}), e.on("error", function(e) {
			t.error(e);
		}), this;
	}, p.prototype.resume = function() {
		if (!r.prototype.resume.call(this)) return !1;
		if (!this.previous && this._sources.length) return this.prepareNextSource(), !0;
		if (!this.previous && !this._sources.length && !this.generatedError) return this.end(), !0;
	}, p.prototype.error = function(e) {
		var t = this._sources;
		if (!r.prototype.error.call(this, e)) return !1;
		for (var n = 0; n < t.length; n++) try {
			t[n].error(e);
		} catch {}
		return !0;
	}, p.prototype.lock = function() {
		r.prototype.lock.call(this);
		for (var e = this._sources, t = 0; t < e.length; t++) e[t].lock();
	}, t.exports = p;
})), we = /* @__PURE__ */ _(((e) => {
	var t = Se(), n = $(), r = function(e, n) {
		var r = e || n, i = t[r];
		if (!i) throw Error(r + " is not a valid compression method !");
		return i;
	};
	e.generateWorker = function(e, t, i) {
		var a = new n(t.streamFiles, i, t.platform, t.encodeFileName), o = 0;
		try {
			e.forEach(function(e, n) {
				o++;
				var i = r(n.options.compression, t.compression), s = n.options.compressionOptions || t.compressionOptions || {}, c = n.dir, l = n.date;
				n._compressWorker(i, s).withStreamInfo("file", {
					name: e,
					dir: c,
					date: l,
					comment: n.comment || "",
					unixPermissions: n.unixPermissions,
					dosPermissions: n.dosPermissions
				}).pipe(a);
			}), a.entriesCount = o;
		} catch (e) {
			a.error(e);
		}
		return a;
	};
})), Te = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = z();
	function i(e, t) {
		r.call(this, "Nodejs stream input adapter for " + e), this._upstreamEnded = !1, this._bindStream(t);
	}
	n.inherits(i, r), i.prototype._bindStream = function(e) {
		var t = this;
		this._stream = e, e.pause(), e.on("data", function(e) {
			t.push({
				data: e,
				meta: { percent: 0 }
			});
		}).on("error", function(e) {
			t.isPaused ? this.generatedError = e : t.error(e);
		}).on("end", function() {
			t.isPaused ? t._upstreamEnded = !0 : t.end();
		});
	}, i.prototype.pause = function() {
		return r.prototype.pause.call(this) ? (this._stream.pause(), !0) : !1;
	}, i.prototype.resume = function() {
		return r.prototype.resume.call(this) ? (this._upstreamEnded ? this.end() : this._stream.resume(), !0) : !1;
	}, t.exports = i;
})), Ee = /* @__PURE__ */ _(((e, t) => {
	var n = se(), r = R(), i = z(), a = le(), o = ue(), s = fe(), c = W(), l = we(), u = F(), d = Te(), f = function(e, t, n) {
		var a = r.getTypeOf(t), l, f = r.extend(n || {}, o);
		f.date = f.date || /* @__PURE__ */ new Date(), f.compression !== null && (f.compression = f.compression.toUpperCase()), typeof f.unixPermissions == "string" && (f.unixPermissions = parseInt(f.unixPermissions, 8)), f.unixPermissions && f.unixPermissions & 16384 && (f.dir = !0), f.dosPermissions && f.dosPermissions & 16 && (f.dir = !0), f.dir && (e = m(e)), f.createFolders && (l = p(e)) && h.call(this, l, !0);
		var g = a === "string" && f.binary === !1 && f.base64 === !1;
		(!n || n.binary === void 0) && (f.binary = !g), (t instanceof s && t.uncompressedSize === 0 || f.dir || !t || t.length === 0) && (f.base64 = !1, f.binary = !0, t = "", f.compression = "STORE", a = "string");
		var _ = null;
		_ = t instanceof s || t instanceof i ? t : u.isNode && u.isStream(t) ? new d(e, t) : r.prepareContent(e, t, f.binary, f.optimizedBinaryString, f.base64);
		var v = new c(e, _, f);
		this.files[e] = v;
	}, p = function(e) {
		e.slice(-1) === "/" && (e = e.substring(0, e.length - 1));
		var t = e.lastIndexOf("/");
		return t > 0 ? e.substring(0, t) : "";
	}, m = function(e) {
		return e.slice(-1) !== "/" && (e += "/"), e;
	}, h = function(e, t) {
		return t = t === void 0 ? o.createFolders : t, e = m(e), this.files[e] || f.call(this, e, null, {
			dir: !0,
			createFolders: t
		}), this.files[e];
	};
	function g(e) {
		return Object.prototype.toString.call(e) === "[object RegExp]";
	}
	t.exports = {
		load: function() {
			throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
		},
		forEach: function(e) {
			var t, n, r;
			for (t in this.files) r = this.files[t], n = t.slice(this.root.length, t.length), n && t.slice(0, this.root.length) === this.root && e(n, r);
		},
		filter: function(e) {
			var t = [];
			return this.forEach(function(n, r) {
				e(n, r) && t.push(r);
			}), t;
		},
		file: function(e, t, n) {
			if (arguments.length === 1) if (g(e)) {
				var r = e;
				return this.filter(function(e, t) {
					return !t.dir && r.test(e);
				});
			} else {
				var i = this.files[this.root + e];
				return i && !i.dir ? i : null;
			}
			else e = this.root + e, f.call(this, e, t, n);
			return this;
		},
		folder: function(e) {
			if (!e) return this;
			if (g(e)) return this.filter(function(t, n) {
				return n.dir && e.test(t);
			});
			var t = this.root + e, n = h.call(this, t), r = this.clone();
			return r.root = n.name, r;
		},
		remove: function(e) {
			e = this.root + e;
			var t = this.files[e];
			if (t ||= (e.slice(-1) !== "/" && (e += "/"), this.files[e]), t && !t.dir) delete this.files[e];
			else for (var n = this.filter(function(t, n) {
				return n.name.slice(0, e.length) === e;
			}), r = 0; r < n.length; r++) delete this.files[n[r].name];
			return this;
		},
		generate: function() {
			throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
		},
		generateInternalStream: function(e) {
			var t, o = {};
			try {
				if (o = r.extend(e || {}, {
					streamFiles: !1,
					compression: "STORE",
					compressionOptions: null,
					type: "",
					platform: "DOS",
					comment: null,
					mimeType: "application/zip",
					encodeFileName: n.utf8encode
				}), o.type = o.type.toLowerCase(), o.compression = o.compression.toUpperCase(), o.type === "binarystring" && (o.type = "string"), !o.type) throw Error("No output type specified.");
				r.checkSupport(o.type), (o.platform === "darwin" || o.platform === "freebsd" || o.platform === "linux" || o.platform === "sunos") && (o.platform = "UNIX"), o.platform === "win32" && (o.platform = "DOS");
				var s = o.comment || this.comment || "";
				t = l.generateWorker(this, o, s);
			} catch (e) {
				t = new i("error"), t.error(e);
			}
			return new a(t, o.type || "string", o.mimeType);
		},
		generateAsync: function(e, t) {
			return this.generateInternalStream(e).accumulate(t);
		},
		generateNodeStream: function(e, t) {
			return e ||= {}, e.type ||= "nodebuffer", this.generateInternalStream(e).toNodejsStream(t);
		}
	};
})), De = /* @__PURE__ */ _(((e, t) => {
	var n = R();
	function r(e) {
		this.data = e, this.length = e.length, this.index = 0, this.zero = 0;
	}
	r.prototype = {
		checkOffset: function(e) {
			this.checkIndex(this.index + e);
		},
		checkIndex: function(e) {
			if (this.length < this.zero + e || e < 0) throw Error("End of data reached (data length = " + this.length + ", asked index = " + e + "). Corrupted zip ?");
		},
		setIndex: function(e) {
			this.checkIndex(e), this.index = e;
		},
		skip: function(e) {
			this.setIndex(this.index + e);
		},
		byteAt: function() {},
		readInt: function(e) {
			var t = 0, n;
			for (this.checkOffset(e), n = this.index + e - 1; n >= this.index; n--) t = (t << 8) + this.byteAt(n);
			return this.index += e, t;
		},
		readString: function(e) {
			return n.transformTo("string", this.readData(e));
		},
		readData: function() {},
		lastIndexOfSignature: function() {},
		readAndCheckSignature: function() {},
		readDate: function() {
			var e = this.readInt(4);
			return new Date(Date.UTC((e >> 25 & 127) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1));
		}
	}, t.exports = r;
})), Oe = /* @__PURE__ */ _(((e, t) => {
	var n = De(), r = R();
	function i(e) {
		n.call(this, e);
		for (var t = 0; t < this.data.length; t++) e[t] = e[t] & 255;
	}
	r.inherits(i, n), i.prototype.byteAt = function(e) {
		return this.data[this.zero + e];
	}, i.prototype.lastIndexOfSignature = function(e) {
		for (var t = e.charCodeAt(0), n = e.charCodeAt(1), r = e.charCodeAt(2), i = e.charCodeAt(3), a = this.length - 4; a >= 0; --a) if (this.data[a] === t && this.data[a + 1] === n && this.data[a + 2] === r && this.data[a + 3] === i) return a - this.zero;
		return -1;
	}, i.prototype.readAndCheckSignature = function(e) {
		var t = e.charCodeAt(0), n = e.charCodeAt(1), r = e.charCodeAt(2), i = e.charCodeAt(3), a = this.readData(4);
		return t === a[0] && n === a[1] && r === a[2] && i === a[3];
	}, i.prototype.readData = function(e) {
		if (this.checkOffset(e), e === 0) return [];
		var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
		return this.index += e, t;
	}, t.exports = i;
})), ke = /* @__PURE__ */ _(((e, t) => {
	var n = De(), r = R();
	function i(e) {
		n.call(this, e);
	}
	r.inherits(i, n), i.prototype.byteAt = function(e) {
		return this.data.charCodeAt(this.zero + e);
	}, i.prototype.lastIndexOfSignature = function(e) {
		return this.data.lastIndexOf(e) - this.zero;
	}, i.prototype.readAndCheckSignature = function(e) {
		return e === this.readData(4);
	}, i.prototype.readData = function(e) {
		this.checkOffset(e);
		var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
		return this.index += e, t;
	}, t.exports = i;
})), Ae = /* @__PURE__ */ _(((e, t) => {
	var n = Oe(), r = R();
	function i(e) {
		n.call(this, e);
	}
	r.inherits(i, n), i.prototype.readData = function(e) {
		if (this.checkOffset(e), e === 0) return new Uint8Array();
		var t = this.data.subarray(this.zero + this.index, this.zero + this.index + e);
		return this.index += e, t;
	}, t.exports = i;
})), je = /* @__PURE__ */ _(((e, t) => {
	var n = Ae(), r = R();
	function i(e) {
		n.call(this, e);
	}
	r.inherits(i, n), i.prototype.readData = function(e) {
		this.checkOffset(e);
		var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
		return this.index += e, t;
	}, t.exports = i;
})), Me = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = P(), i = Oe(), a = ke(), o = je(), s = Ae();
	t.exports = function(e) {
		var t = n.getTypeOf(e);
		return n.checkSupport(t), t === "string" && !r.uint8array ? new a(e) : t === "nodebuffer" ? new o(e) : r.uint8array ? new s(n.transformTo("uint8array", e)) : new i(n.transformTo("array", e));
	};
})), Ne = /* @__PURE__ */ _(((e, t) => {
	var n = Me(), r = R(), i = fe(), a = H(), o = se(), s = Se(), c = P(), l = 0, u = 3, d = function(e) {
		for (var t in s) if (Object.prototype.hasOwnProperty.call(s, t) && s[t].magic === e) return s[t];
		return null;
	};
	function f(e, t) {
		this.options = e, this.loadOptions = t;
	}
	f.prototype = {
		isEncrypted: function() {
			return (this.bitFlag & 1) == 1;
		},
		useUTF8: function() {
			return (this.bitFlag & 2048) == 2048;
		},
		readLocalPart: function(e) {
			var t, n;
			if (e.skip(22), this.fileNameLength = e.readInt(2), n = e.readInt(2), this.fileName = e.readData(this.fileNameLength), e.skip(n), this.compressedSize === -1 || this.uncompressedSize === -1) throw Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
			if (t = d(this.compressionMethod), t === null) throw Error("Corrupted zip : compression " + r.pretty(this.compressionMethod) + " unknown (inner file : " + r.transformTo("string", this.fileName) + ")");
			this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t, e.readData(this.compressedSize));
		},
		readCentralPart: function(e) {
			this.versionMadeBy = e.readInt(2), e.skip(2), this.bitFlag = e.readInt(2), this.compressionMethod = e.readString(2), this.date = e.readDate(), this.crc32 = e.readInt(4), this.compressedSize = e.readInt(4), this.uncompressedSize = e.readInt(4);
			var t = e.readInt(2);
			if (this.extraFieldsLength = e.readInt(2), this.fileCommentLength = e.readInt(2), this.diskNumberStart = e.readInt(2), this.internalFileAttributes = e.readInt(2), this.externalFileAttributes = e.readInt(4), this.localHeaderOffset = e.readInt(4), this.isEncrypted()) throw Error("Encrypted zip are not supported");
			e.skip(t), this.readExtraFields(e), this.parseZIP64ExtraField(e), this.fileComment = e.readData(this.fileCommentLength);
		},
		processAttributes: function() {
			this.unixPermissions = null, this.dosPermissions = null;
			var e = this.versionMadeBy >> 8;
			this.dir = !!(this.externalFileAttributes & 16), e === l && (this.dosPermissions = this.externalFileAttributes & 63), e === u && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), !this.dir && this.fileNameStr.slice(-1) === "/" && (this.dir = !0);
		},
		parseZIP64ExtraField: function() {
			if (this.extraFields[1]) {
				var e = n(this.extraFields[1].value);
				this.uncompressedSize === r.MAX_VALUE_32BITS && (this.uncompressedSize = e.readInt(8)), this.compressedSize === r.MAX_VALUE_32BITS && (this.compressedSize = e.readInt(8)), this.localHeaderOffset === r.MAX_VALUE_32BITS && (this.localHeaderOffset = e.readInt(8)), this.diskNumberStart === r.MAX_VALUE_32BITS && (this.diskNumberStart = e.readInt(4));
			}
		},
		readExtraFields: function(e) {
			var t = e.index + this.extraFieldsLength, n, r, i;
			for (this.extraFields ||= {}; e.index + 4 < t;) n = e.readInt(2), r = e.readInt(2), i = e.readData(r), this.extraFields[n] = {
				id: n,
				length: r,
				value: i
			};
			e.setIndex(t);
		},
		handleUTF8: function() {
			var e = c.uint8array ? "uint8array" : "array";
			if (this.useUTF8()) this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
			else {
				var t = this.findExtraFieldUnicodePath();
				if (t !== null) this.fileNameStr = t;
				else {
					var n = r.transformTo(e, this.fileName);
					this.fileNameStr = this.loadOptions.decodeFileName(n);
				}
				var i = this.findExtraFieldUnicodeComment();
				if (i !== null) this.fileCommentStr = i;
				else {
					var a = r.transformTo(e, this.fileComment);
					this.fileCommentStr = this.loadOptions.decodeFileName(a);
				}
			}
		},
		findExtraFieldUnicodePath: function() {
			var e = this.extraFields[28789];
			if (e) {
				var t = n(e.value);
				return t.readInt(1) !== 1 || a(this.fileName) !== t.readInt(4) ? null : o.utf8decode(t.readData(e.length - 5));
			}
			return null;
		},
		findExtraFieldUnicodeComment: function() {
			var e = this.extraFields[25461];
			if (e) {
				var t = n(e.value);
				return t.readInt(1) !== 1 || a(this.fileComment) !== t.readInt(4) ? null : o.utf8decode(t.readData(e.length - 5));
			}
			return null;
		}
	}, t.exports = f;
})), Pe = /* @__PURE__ */ _(((e, t) => {
	var n = Me(), r = R(), i = Ce(), a = Ne(), o = P();
	function s(e) {
		this.files = [], this.loadOptions = e;
	}
	s.prototype = {
		checkSignature: function(e) {
			if (!this.reader.readAndCheckSignature(e)) {
				this.reader.index -= 4;
				var t = this.reader.readString(4);
				throw Error("Corrupted zip or bug: unexpected signature (" + r.pretty(t) + ", expected " + r.pretty(e) + ")");
			}
		},
		isSignature: function(e, t) {
			var n = this.reader.index;
			this.reader.setIndex(e);
			var r = this.reader.readString(4) === t;
			return this.reader.setIndex(n), r;
		},
		readBlockEndOfCentral: function() {
			this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
			var e = this.reader.readData(this.zipCommentLength), t = o.uint8array ? "uint8array" : "array", n = r.transformTo(t, e);
			this.zipComment = this.loadOptions.decodeFileName(n);
		},
		readBlockZip64EndOfCentral: function() {
			this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
			for (var e = this.zip64EndOfCentralSize - 44, t = 0, n, r, i; t < e;) n = this.reader.readInt(2), r = this.reader.readInt(4), i = this.reader.readData(r), this.zip64ExtensibleData[n] = {
				id: n,
				length: r,
				value: i
			};
		},
		readBlockZip64EndOfCentralLocator: function() {
			if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), this.disksCount > 1) throw Error("Multi-volumes zip are not supported");
		},
		readLocalFiles: function() {
			var e, t;
			for (e = 0; e < this.files.length; e++) t = this.files[e], this.reader.setIndex(t.localHeaderOffset), this.checkSignature(i.LOCAL_FILE_HEADER), t.readLocalPart(this.reader), t.handleUTF8(), t.processAttributes();
		},
		readCentralDir: function() {
			var e;
			for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(i.CENTRAL_FILE_HEADER);) e = new a({ zip64: this.zip64 }, this.loadOptions), e.readCentralPart(this.reader), this.files.push(e);
			if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
		},
		readEndOfCentral: function() {
			var e = this.reader.lastIndexOfSignature(i.CENTRAL_DIRECTORY_END);
			if (e < 0) throw this.isSignature(0, i.LOCAL_FILE_HEADER) ? Error("Corrupted zip: can't find end of central directory") : Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
			this.reader.setIndex(e);
			var t = e;
			if (this.checkSignature(i.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === r.MAX_VALUE_16BITS || this.diskWithCentralDirStart === r.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === r.MAX_VALUE_16BITS || this.centralDirRecords === r.MAX_VALUE_16BITS || this.centralDirSize === r.MAX_VALUE_32BITS || this.centralDirOffset === r.MAX_VALUE_32BITS) {
				if (this.zip64 = !0, e = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR), e < 0) throw Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
				if (this.reader.setIndex(e), this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, i.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw Error("Corrupted zip: can't find the ZIP64 end of central directory");
				this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
			}
			var n = this.centralDirOffset + this.centralDirSize;
			this.zip64 && (n += 20, n += 12 + this.zip64EndOfCentralSize);
			var a = t - n;
			if (a > 0) this.isSignature(t, i.CENTRAL_FILE_HEADER) || (this.reader.zero = a);
			else if (a < 0) throw Error("Corrupted zip: missing " + Math.abs(a) + " bytes.");
		},
		prepareReader: function(e) {
			this.reader = n(e);
		},
		load: function(e) {
			this.prepareReader(e), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
		}
	}, t.exports = s;
})), Fe = /* @__PURE__ */ _(((e, t) => {
	var n = R(), r = I(), i = se(), a = Pe(), o = U(), s = F();
	function c(e) {
		return new r.Promise(function(t, n) {
			var r = e.decompressed.getContentWorker().pipe(new o());
			r.on("error", function(e) {
				n(e);
			}).on("end", function() {
				r.streamInfo.crc32 === e.decompressed.crc32 ? t() : n(/* @__PURE__ */ Error("Corrupted zip : CRC32 mismatch"));
			}).resume();
		});
	}
	t.exports = function(e, t) {
		var o = this;
		return t = n.extend(t || {}, {
			base64: !1,
			checkCRC32: !1,
			optimizedBinaryString: !1,
			createFolders: !1,
			decodeFileName: i.utf8decode
		}), s.isNode && s.isStream(e) ? r.Promise.reject(/* @__PURE__ */ Error("JSZip can't accept a stream when loading a zip file.")) : n.prepareContent("the loaded zip file", e, !0, t.optimizedBinaryString, t.base64).then(function(e) {
			var n = new a(t);
			return n.load(e), n;
		}).then(function(e) {
			var n = [r.Promise.resolve(e)], i = e.files;
			if (t.checkCRC32) for (var a = 0; a < i.length; a++) n.push(c(i[a]));
			return r.Promise.all(n);
		}).then(function(e) {
			for (var r = e.shift(), i = r.files, a = 0; a < i.length; a++) {
				var s = i[a], c = s.fileNameStr, l = n.resolve(s.fileNameStr);
				o.file(l, s.decompressed, {
					binary: !0,
					optimizedBinaryString: !0,
					date: s.date,
					dir: s.dir,
					comment: s.fileCommentStr.length ? s.fileCommentStr : null,
					unixPermissions: s.unixPermissions,
					dosPermissions: s.dosPermissions,
					createFolders: t.createFolders
				}), s.dir || (o.file(l).unsafeOriginalName = c);
			}
			return r.zipComment.length && (o.comment = r.zipComment), o;
		});
	};
})), Ie = /* @__PURE__ */ ee((/* @__PURE__ */ _(((e, t) => {
	function n() {
		if (!(this instanceof n)) return new n();
		if (arguments.length) throw Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
		this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function() {
			var e = new n();
			for (var t in this) typeof this[t] != "function" && (e[t] = this[t]);
			return e;
		};
	}
	n.prototype = Ee(), n.prototype.loadAsync = Fe(), n.support = P(), n.defaults = ue(), n.version = "3.10.1", n.loadAsync = function(e, t) {
		return new n().loadAsync(e, t);
	}, n.external = I(), t.exports = n;
})))(), 1), Le = new Set([
	".jpg",
	".jpeg",
	".png",
	".webp",
	".gif",
	".bmp",
	".avif"
]), Re = new Set([".cbz", ".zip"]), ze = !o.isPackaged, Be = r.dirname(i(import.meta.url)), Ve = r.join(Be, "../dist"), He = r.join(o.getPath("userData"), "kindle-manga-state.json"), Ue = {
	author: "Unknown Creator",
	outputDirectory: o.getPath("downloads"),
	readingDirection: "rtl",
	maxWidth: 1400,
	quality: 80
}, We = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
});
function Ge(e) {
	return e.sort((e, t) => We.compare(e, t));
}
function Ke(e) {
	return e.trim().split("").filter((e) => e >= " " && !/[<>:"/\\|?*]/.test(e)).join("").replace(/\s+/g, " ").replace(/\.+$/, "");
}
function qe(t) {
	return e("sha1").update(t).digest("hex");
}
function Je(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&apos;");
}
function Ye(e) {
	let t = r.parse(e);
	return t.name || t.base;
}
async function Xe(e) {
	try {
		return await n.access(e), !0;
	} catch {
		return !1;
	}
}
async function Ze() {
	if (!await Xe(He)) return {
		settings: Ue,
		sourcePaths: []
	};
	let e = await n.readFile(He, "utf8"), t = JSON.parse(e);
	return {
		settings: {
			...Ue,
			...t.settings ?? {}
		},
		sourcePaths: Array.isArray(t.sourcePaths) ? t.sourcePaths : []
	};
}
async function Qe(e) {
	await n.mkdir(r.dirname(He), { recursive: !0 }), await n.writeFile(He, JSON.stringify(e, null, 2), "utf8");
}
async function $e(e) {
	let t = await n.readdir(e, { withFileTypes: !0 });
	return Ge(t.map((e) => e.name)).map((e) => t.find((t) => t.name === e));
}
function et(e) {
	return Le.has(r.extname(e).toLowerCase());
}
function tt(e) {
	return Re.has(r.extname(e).toLowerCase());
}
async function nt(e) {
	let t = await n.readdir(e, { withFileTypes: !0 }), i = [];
	for (let n of Ge(t.map((e) => e.name))) {
		let a = r.join(e, n), o = t.find((e) => e.name === n);
		if (o) {
			if (o.isDirectory()) {
				i.push(...await nt(a));
				continue;
			}
			o.isFile() && et(o.name) && i.push(a);
		}
	}
	return i;
}
async function rt(e) {
	let t = await n.readFile(e), r = await Ie.default.loadAsync(t);
	return Ge(Object.values(r.files).filter((e) => !e.dir && et(e.name)).map((e) => e.name));
}
function it(e, t, n, r) {
	return {
		id: qe(`${n}:${t}`),
		name: e,
		kind: n,
		sourcePath: t,
		pageCount: r
	};
}
async function at(e) {
	let t = await n.stat(e);
	if (t.isFile() && tt(e)) {
		let t = await rt(e);
		if (t.length === 0) return null;
		let n = Ye(e);
		return {
			id: qe(e),
			name: n,
			kind: "archive",
			sourcePath: e,
			suggestedTitle: n,
			totalPages: t.length,
			entries: [it(n, e, "archive-images", t.length)],
			importedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
	}
	if (!t.isDirectory()) return null;
	let i = r.basename(e), a = await $e(e), o = a.filter((e) => e.isFile() && et(e.name)).map((t) => r.join(e, t.name)), s = [];
	o.length > 0 && s.push(it(i, e, "folder-images", o.length));
	for (let t of a) {
		let n = r.join(e, t.name);
		if (t.isDirectory()) {
			let e = await nt(n);
			e.length > 0 && s.push(it(t.name, n, "folder-images", e.length));
			continue;
		}
		if (t.isFile() && tt(t.name)) {
			let e = await rt(n);
			e.length > 0 && s.push(it(Ye(n), n, "archive-images", e.length));
		}
	}
	return s.length === 0 ? null : {
		id: qe(e),
		name: i,
		kind: "folder",
		sourcePath: e,
		suggestedTitle: i,
		totalPages: s.reduce((e, t) => e + t.pageCount, 0),
		entries: s,
		importedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
async function ot() {
	let e = await Ze(), t = [...e.sourcePaths], n = [], r = [];
	for (let e of t) {
		if (!await Xe(e)) continue;
		let t = await at(e);
		t && (n.push(t), r.push(e));
	}
	return (r.length !== e.sourcePaths.length || r.some((t, n) => t !== e.sourcePaths[n])) && await Qe({
		settings: e.settings,
		sourcePaths: r
	}), {
		settings: e.settings,
		sources: n
	};
}
async function st(e) {
	let t = await Ze(), n = [...t.sourcePaths], r = [];
	for (let t of e) {
		if (n.includes(t)) continue;
		let e = await at(t);
		e && (n.push(t), r.push({
			id: e.id,
			name: e.name
		}));
	}
	return await Qe({
		settings: t.settings,
		sourcePaths: n
	}), r;
}
async function ct(e) {
	let t = await Ze(), n = {
		...t.settings,
		...e
	};
	return await Qe({
		settings: n,
		sourcePaths: t.sourcePaths
	}), n;
}
async function lt(e) {
	let t = (await ot()).sources.find((t) => t.id === e);
	if (!t) throw Error("Source not found. Try importing it again.");
	return t;
}
async function ut(e) {
	if (e.kind === "folder-images") {
		let t = await nt(e.sourcePath);
		return Promise.all(t.map(async (e) => ({
			name: r.basename(e),
			buffer: await n.readFile(e)
		})));
	}
	let t = await n.readFile(e.sourcePath), i = await Ie.default.loadAsync(t), a = Ge(Object.values(i.files).filter((e) => !e.dir && et(e.name)).map((e) => e.name));
	return Promise.all(a.map(async (e) => ({
		name: r.basename(e),
		buffer: await i.file(e).async("nodebuffer")
	})));
}
async function dt(e, t, n) {
	let r = l.createFromBuffer(e);
	if (r.isEmpty()) return e;
	let i = r.getSize();
	if (i.width === 0 || i.height === 0) return e;
	let a = Math.min(i.width, t), o = Math.max(1, Math.round(i.height / i.width * a));
	return r.resize({
		width: a,
		height: o,
		quality: "better"
	}).toJPEG(n);
}
async function ft(e) {
	if (!e.outputDirectory) throw Error("Choose an output directory before exporting.");
	let i = await lt(e.sourceId), a = new Set(e.chapterIds), o = i.entries.filter((e) => a.has(e.id));
	if (o.length === 0) throw Error("Select at least one chapter before exporting.");
	let s = new Ie.default(), c = t(), l = Ke(e.title) || Ke(i.suggestedTitle), u = r.join(e.outputDirectory, `${l}.epub`);
	s.file("mimetype", "application/epub+zip", { compression: "STORE" }), s.file("META-INF/container.xml", "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<container version=\"1.0\" xmlns=\"urn:oasis:names:tc:opendocument:xmlns:container\">\n  <rootfiles>\n    <rootfile full-path=\"OEBPS/content.opf\" media-type=\"application/oebps-package+xml\"/>\n  </rootfiles>\n</container>");
	let d = ["<item id=\"nav\" href=\"nav.xhtml\" media-type=\"application/xhtml+xml\" properties=\"nav\"/>", "<item id=\"css\" href=\"styles.css\" media-type=\"text/css\"/>"], f = [], p = [];
	s.file("OEBPS/styles.css", "body { margin: 0; padding: 0; background: #111; }\nsection { display: block; text-align: center; page-break-after: always; }\nimg { display: block; width: 100%; height: auto; margin: 0 auto; }\nnav ol { padding-left: 1.2rem; }\nnav li { margin: 0.4rem 0; }");
	let m = 0, h = !1;
	for (let [t, n] of o.entries()) {
		let r = await ut(n);
		if (r.length === 0) continue;
		let i = `page-${m + 1}`;
		p.push(`<li><a href="${i}.xhtml">${Je(n.name)}</a></li>`);
		for (let t of r) {
			m += 1;
			let r = `page-${m}`, i = `image-${m}`, a = `images/${r}.jpg`, o = await dt(t.buffer, e.maxWidth, e.quality);
			s.file(`OEBPS/${a}`, o), s.file(`OEBPS/${r}.xhtml`, `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head>
    <title>${Je(e.title)} - ${Je(n.name)} - ${m}</title>
    <link rel="stylesheet" type="text/css" href="styles.css"/>
  </head>
  <body dir="${e.readingDirection}">
    <section>
      <img src="${a}" alt="${Je(n.name)} page ${m}" />
    </section>
  </body>
</html>`);
			let c = h ? "" : " properties=\"cover-image\"";
			d.push(`<item id="${i}" href="${a}" media-type="image/jpeg"${c}/>`), d.push(`<item id="${r}" href="${r}.xhtml" media-type="application/xhtml+xml"/>`), f.push(`<itemref idref="${r}"/>`), h ||= !0;
		}
		if (t < o.length - 1) {
			let e = `chapter-divider-${t + 1}`;
			s.file(`OEBPS/${e}.xhtml`, `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head>
    <title>${Je(n.name)}</title>
    <link rel="stylesheet" type="text/css" href="styles.css"/>
  </head>
  <body>
    <section>
      <h1>${Je(n.name)}</h1>
    </section>
  </body>
</html>`), d.push(`<item id="${e}" href="${e}.xhtml" media-type="application/xhtml+xml"/>`), f.push(`<itemref idref="${e}"/>`);
		}
	}
	s.file("OEBPS/nav.xhtml", `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en">
  <head>
    <title>${Je(e.title)}</title>
  </head>
  <body>
    <nav epub:type="toc" id="toc">
      <h1>${Je(e.title)}</h1>
      <ol>
        ${p.join("\n        ")}
      </ol>
    </nav>
  </body>
</html>`), s.file("OEBPS/content.opf", `<?xml version="1.0" encoding="utf-8"?>
<package version="3.0" unique-identifier="bookid" xmlns="http://www.idpf.org/2007/opf">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">urn:uuid:${c}</dc:identifier>
    <dc:title>${Je(e.title)}</dc:title>
    <dc:creator>${Je(e.author)}</dc:creator>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">${(/* @__PURE__ */ new Date()).toISOString().replace(/\.\d{3}Z$/, "Z")}</meta>
  </metadata>
  <manifest>
    ${d.join("\n    ")}
  </manifest>
  <spine page-progression-direction="${e.readingDirection}">
    ${f.join("\n    ")}
  </spine>
</package>`), await n.mkdir(e.outputDirectory, { recursive: !0 });
	let g = await s.generateAsync({
		type: "nodebuffer",
		compression: "DEFLATE",
		compressionOptions: { level: 9 }
	});
	return await n.writeFile(u, g), { outputPath: u };
}
async function pt() {
	let e = await s.showOpenDialog({
		title: "Import chapter folders or CBZ files",
		properties: [
			"openFile",
			"openDirectory",
			"multiSelections"
		],
		filters: [{
			name: "Supported files",
			extensions: ["cbz", "zip"]
		}, {
			name: "All files",
			extensions: ["*"]
		}]
	});
	return e.canceled ? [] : e.filePaths;
}
async function mt() {
	let e = await s.showOpenDialog({
		title: "Choose EPUB output folder",
		properties: ["openDirectory", "createDirectory"]
	});
	return e.canceled ? null : e.filePaths[0];
}
function ht() {
	let e = new a({
		width: 1440,
		height: 960,
		minWidth: 1100,
		minHeight: 760,
		titleBarStyle: "hiddenInset",
		backgroundColor: "#fff7ef",
		webPreferences: { preload: r.join(Be, "preload.mjs") }
	});
	ze && process.env.VITE_DEV_SERVER_URL ? (e.loadURL(process.env.VITE_DEV_SERVER_URL), e.webContents.openDevTools({ mode: "detach" })) : e.loadFile(r.join(Ve, "index.html"));
}
o.whenReady().then(() => {
	c.handle("app:load-state", async () => ot()), c.handle("app:import-sources", async () => st(await pt())), c.handle("app:rescan-source", async (e, t) => lt(t)), c.handle("app:choose-output-directory", async () => mt()), c.handle("app:update-settings", async (e, t) => ct(t)), c.handle("app:export-epub", async (e, t) => ft(t)), c.handle("app:reveal-in-finder", async (e, t) => {
		await u.showItemInFolder(t);
	}), c.handle("app:open-send-to-kindle", async () => {
		await u.openExternal("https://www.amazon.com/sendtokindle");
	}), ht(), o.on("activate", () => {
		a.getAllWindows().length === 0 && ht();
	});
}), o.on("window-all-closed", () => {
	process.platform !== "darwin" && o.quit();
}), o.on("before-quit", () => {});
//#endregion
