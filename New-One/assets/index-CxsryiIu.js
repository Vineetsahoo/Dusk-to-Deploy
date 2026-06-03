var e = Object.create
  , t = Object.defineProperty
  , n = Object.getOwnPropertyDescriptor
  , r = Object.getOwnPropertyNames
  , i = Object.getPrototypeOf
  , a = Object.prototype.hasOwnProperty
  , o = (e, t) => () => (e && (t = e(e = 0)),
t)
  , s = (e, t) => () => (t || (e((t = {
    exports: {}
}).exports, t),
e = null),
t.exports)
  , c = (e, n) => {
    let r = {};
    for (var i in e)
        t(r, i, {
            get: e[i],
            enumerable: !0
        });
    return n || t(r, Symbol.toStringTag, {
        value: `Module`
    }),
    r
}
  , l = (e, i, o, s) => {
    if (i && typeof i == `object` || typeof i == `function`)
        for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
            d = c[l],
            !a.call(e, d) && d !== o && t(e, d, {
                get: (e => i[e]).bind(null, d),
                enumerable: !(s = n(i, d)) || s.enumerable
            });
    return e
}
  , u = (n, r, a) => (a = n == null ? {} : e(i(n)),
l(r || !n || !n.__esModule ? t(a, `default`, {
    value: n,
    enumerable: !0
}) : a, n))
  , d = e => a.call(e, `module.exports`) ? e[`module.exports`] : l(t({}, `__esModule`, {
    value: !0
}), e);
(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`))
        return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`))
        n(e);
    new MutationObserver(e => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes)
                    e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity),
        e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
        e.crossOrigin === `use-credentials` ? t.credentials = `include` : e.crossOrigin === `anonymous` ? t.credentials = `omit` : t.credentials = `same-origin`,
        t
    }
    function n(e) {
        if (e.ep)
            return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n)
    }
}
)();
var f = s((e => {
    var t = Symbol.for(`react.element`)
      , n = Symbol.for(`react.portal`)
      , r = Symbol.for(`react.fragment`)
      , i = Symbol.for(`react.strict_mode`)
      , a = Symbol.for(`react.profiler`)
      , o = Symbol.for(`react.provider`)
      , s = Symbol.for(`react.context`)
      , c = Symbol.for(`react.forward_ref`)
      , l = Symbol.for(`react.suspense`)
      , u = Symbol.for(`react.memo`)
      , d = Symbol.for(`react.lazy`)
      , f = Symbol.iterator;
    function p(e) {
        return typeof e != `object` || !e ? null : (e = f && e[f] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var m = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , h = Object.assign
      , g = {};
    function _(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = g,
        this.updater = n || m
    }
    _.prototype.isReactComponent = {},
    _.prototype.setState = function(e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
            throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);
        this.updater.enqueueSetState(this, e, t, `setState`)
    }
    ,
    _.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
    }
    ;
    function v() {}
    v.prototype = _.prototype;
    function y(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = g,
        this.updater = n || m
    }
    var b = y.prototype = new v;
    b.constructor = y,
    h(b, _.prototype),
    b.isPureReactComponent = !0;
    var x = Array.isArray
      , S = Object.prototype.hasOwnProperty
      , C = {
        current: null
    }
      , w = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function T(e, n, r) {
        var i, a = {}, o = null, s = null;
        if (n != null)
            for (i in n.ref !== void 0 && (s = n.ref),
            n.key !== void 0 && (o = `` + n.key),
            n)
                S.call(n, i) && !w.hasOwnProperty(i) && (a[i] = n[i]);
        var c = arguments.length - 2;
        if (c === 1)
            a.children = r;
        else if (1 < c) {
            for (var l = Array(c), u = 0; u < c; u++)
                l[u] = arguments[u + 2];
            a.children = l
        }
        if (e && e.defaultProps)
            for (i in c = e.defaultProps,
            c)
                a[i] === void 0 && (a[i] = c[i]);
        return {
            $$typeof: t,
            type: e,
            key: o,
            ref: s,
            props: a,
            _owner: C.current
        }
    }
    function E(e, n) {
        return {
            $$typeof: t,
            type: e.type,
            key: n,
            ref: e.ref,
            props: e.props,
            _owner: e._owner
        }
    }
    function D(e) {
        return typeof e == `object` && !!e && e.$$typeof === t
    }
    function O(e) {
        var t = {
            "=": `=0`,
            ":": `=2`
        };
        return `$` + e.replace(/[=:]/g, function(e) {
            return t[e]
        })
    }
    var k = /\/+/g;
    function A(e, t) {
        return typeof e == `object` && e && e.key != null ? O(`` + e.key) : t.toString(36)
    }
    function j(e, r, i, a, o) {
        var s = typeof e;
        (s === `undefined` || s === `boolean`) && (e = null);
        var c = !1;
        if (e === null)
            c = !0;
        else
            switch (s) {
            case `string`:
            case `number`:
                c = !0;
                break;
            case `object`:
                switch (e.$$typeof) {
                case t:
                case n:
                    c = !0
                }
            }
        if (c)
            return c = e,
            o = o(c),
            e = a === `` ? `.` + A(c, 0) : a,
            x(o) ? (i = ``,
            e != null && (i = e.replace(k, `$&/`) + `/`),
            j(o, r, i, ``, function(e) {
                return e
            })) : o != null && (D(o) && (o = E(o, i + (!o.key || c && c.key === o.key ? `` : (`` + o.key).replace(k, `$&/`) + `/`) + e)),
            r.push(o)),
            1;
        if (c = 0,
        a = a === `` ? `.` : a + `:`,
        x(e))
            for (var l = 0; l < e.length; l++) {
                s = e[l];
                var u = a + A(s, l);
                c += j(s, r, i, u, o)
            }
        else if (u = p(e),
        typeof u == `function`)
            for (e = u.call(e),
            l = 0; !(s = e.next()).done; )
                s = s.value,
                u = a + A(s, l++),
                c += j(s, r, i, u, o);
        else if (s === `object`)
            throw r = String(e),
            Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
        return c
    }
    function M(e, t, n) {
        if (e == null)
            return e;
        var r = []
          , i = 0;
        return j(e, r, ``, ``, function(e) {
            return t.call(n, e, i++)
        }),
        r
    }
    function ee(e) {
        if (e._status === -1) {
            var t = e._result;
            t = t(),
            t.then(function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 1,
                e._result = t)
            }, function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 2,
                e._result = t)
            }),
            e._status === -1 && (e._status = 0,
            e._result = t)
        }
        if (e._status === 1)
            return e._result.default;
        throw e._result
    }
    var N = {
        current: null
    }
      , te = {
        transition: null
    }
      , ne = {
        ReactCurrentDispatcher: N,
        ReactCurrentBatchConfig: te,
        ReactCurrentOwner: C
    };
    function re() {
        throw Error(`act(...) is not supported in production builds of React.`)
    }
    e.Children = {
        map: M,
        forEach: function(e, t, n) {
            M(e, function() {
                t.apply(this, arguments)
            }, n)
        },
        count: function(e) {
            var t = 0;
            return M(e, function() {
                t++
            }),
            t
        },
        toArray: function(e) {
            return M(e, function(e) {
                return e
            }) || []
        },
        only: function(e) {
            if (!D(e))
                throw Error(`React.Children.only expected to receive a single React element child.`);
            return e
        }
    },
    e.Component = _,
    e.Fragment = r,
    e.Profiler = a,
    e.PureComponent = y,
    e.StrictMode = i,
    e.Suspense = l,
    e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ne,
    e.act = re,
    e.cloneElement = function(e, n, r) {
        if (e == null)
            throw Error(`React.cloneElement(...): The argument must be a React element, but you passed ` + e + `.`);
        var i = h({}, e.props)
          , a = e.key
          , o = e.ref
          , s = e._owner;
        if (n != null) {
            if (n.ref !== void 0 && (o = n.ref,
            s = C.current),
            n.key !== void 0 && (a = `` + n.key),
            e.type && e.type.defaultProps)
                var c = e.type.defaultProps;
            for (l in n)
                S.call(n, l) && !w.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l])
        }
        var l = arguments.length - 2;
        if (l === 1)
            i.children = r;
        else if (1 < l) {
            c = Array(l);
            for (var u = 0; u < l; u++)
                c[u] = arguments[u + 2];
            i.children = c
        }
        return {
            $$typeof: t,
            type: e.type,
            key: a,
            ref: o,
            props: i,
            _owner: s
        }
    }
    ,
    e.createContext = function(e) {
        return e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        },
        e.Provider = {
            $$typeof: o,
            _context: e
        },
        e.Consumer = e
    }
    ,
    e.createElement = T,
    e.createFactory = function(e) {
        var t = T.bind(null, e);
        return t.type = e,
        t
    }
    ,
    e.createRef = function() {
        return {
            current: null
        }
    }
    ,
    e.forwardRef = function(e) {
        return {
            $$typeof: c,
            render: e
        }
    }
    ,
    e.isValidElement = D,
    e.lazy = function(e) {
        return {
            $$typeof: d,
            _payload: {
                _status: -1,
                _result: e
            },
            _init: ee
        }
    }
    ,
    e.memo = function(e, t) {
        return {
            $$typeof: u,
            type: e,
            compare: t === void 0 ? null : t
        }
    }
    ,
    e.startTransition = function(e) {
        var t = te.transition;
        te.transition = {};
        try {
            e()
        } finally {
            te.transition = t
        }
    }
    ,
    e.unstable_act = re,
    e.useCallback = function(e, t) {
        return N.current.useCallback(e, t)
    }
    ,
    e.useContext = function(e) {
        return N.current.useContext(e)
    }
    ,
    e.useDebugValue = function() {}
    ,
    e.useDeferredValue = function(e) {
        return N.current.useDeferredValue(e)
    }
    ,
    e.useEffect = function(e, t) {
        return N.current.useEffect(e, t)
    }
    ,
    e.useId = function() {
        return N.current.useId()
    }
    ,
    e.useImperativeHandle = function(e, t, n) {
        return N.current.useImperativeHandle(e, t, n)
    }
    ,
    e.useInsertionEffect = function(e, t) {
        return N.current.useInsertionEffect(e, t)
    }
    ,
    e.useLayoutEffect = function(e, t) {
        return N.current.useLayoutEffect(e, t)
    }
    ,
    e.useMemo = function(e, t) {
        return N.current.useMemo(e, t)
    }
    ,
    e.useReducer = function(e, t, n) {
        return N.current.useReducer(e, t, n)
    }
    ,
    e.useRef = function(e) {
        return N.current.useRef(e)
    }
    ,
    e.useState = function(e) {
        return N.current.useState(e)
    }
    ,
    e.useSyncExternalStore = function(e, t, n) {
        return N.current.useSyncExternalStore(e, t, n)
    }
    ,
    e.useTransition = function() {
        return N.current.useTransition()
    }
    ,
    e.version = `18.3.1`
}
))
  , p = s(( (e, t) => {
    t.exports = f()
}
))
  , m = s((e => {
    function t(e, t) {
        var n = e.length;
        e.push(t);
        a: for (; 0 < n; ) {
            var r = n - 1 >>> 1
              , a = e[r];
            if (0 < i(a, t))
                e[r] = t,
                e[n] = a,
                n = r;
            else
                break a
        }
    }
    function n(e) {
        return e.length === 0 ? null : e[0]
    }
    function r(e) {
        if (e.length === 0)
            return null;
        var t = e[0]
          , n = e.pop();
        if (n !== t) {
            e[0] = n;
            a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
                var s = 2 * (r + 1) - 1
                  , c = e[s]
                  , l = s + 1
                  , u = e[l];
                if (0 > i(c, n))
                    l < a && 0 > i(u, c) ? (e[r] = u,
                    e[l] = n,
                    r = l) : (e[r] = c,
                    e[s] = n,
                    r = s);
                else if (l < a && 0 > i(u, n))
                    e[r] = u,
                    e[l] = n,
                    r = l;
                else
                    break a
            }
        }
        return t
    }
    function i(e, t) {
        var n = e.sortIndex - t.sortIndex;
        return n === 0 ? e.id - t.id : n
    }
    if (typeof performance == `object` && typeof performance.now == `function`) {
        var a = performance;
        e.unstable_now = function() {
            return a.now()
        }
    } else {
        var o = Date
          , s = o.now();
        e.unstable_now = function() {
            return o.now() - s
        }
    }
    var c = []
      , l = []
      , u = 1
      , d = null
      , f = 3
      , p = !1
      , m = !1
      , h = !1
      , g = typeof setTimeout == `function` ? setTimeout : null
      , _ = typeof clearTimeout == `function` ? clearTimeout : null
      , v = typeof setImmediate < `u` ? setImmediate : null;
    typeof navigator < `u` && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(e) {
        for (var i = n(l); i !== null; ) {
            if (i.callback === null)
                r(l);
            else if (i.startTime <= e)
                r(l),
                i.sortIndex = i.expirationTime,
                t(c, i);
            else
                break;
            i = n(l)
        }
    }
    function b(e) {
        if (h = !1,
        y(e),
        !m)
            if (n(c) !== null)
                m = !0,
                M(x);
            else {
                var t = n(l);
                t !== null && ee(b, t.startTime - e)
            }
    }
    function x(t, i) {
        m = !1,
        h && (h = !1,
        _(w),
        w = -1),
        p = !0;
        var a = f;
        try {
            for (y(i),
            d = n(c); d !== null && (!(d.expirationTime > i) || t && !D()); ) {
                var o = d.callback;
                if (typeof o == `function`) {
                    d.callback = null,
                    f = d.priorityLevel;
                    var s = o(d.expirationTime <= i);
                    i = e.unstable_now(),
                    typeof s == `function` ? d.callback = s : d === n(c) && r(c),
                    y(i)
                } else
                    r(c);
                d = n(c)
            }
            if (d !== null)
                var u = !0;
            else {
                var g = n(l);
                g !== null && ee(b, g.startTime - i),
                u = !1
            }
            return u
        } finally {
            d = null,
            f = a,
            p = !1
        }
    }
    var S = !1
      , C = null
      , w = -1
      , T = 5
      , E = -1;
    function D() {
        return !(e.unstable_now() - E < T)
    }
    function O() {
        if (C !== null) {
            var t = e.unstable_now();
            E = t;
            var n = !0;
            try {
                n = C(!0, t)
            } finally {
                n ? k() : (S = !1,
                C = null)
            }
        } else
            S = !1
    }
    var k;
    if (typeof v == `function`)
        k = function() {
            v(O)
        }
        ;
    else if (typeof MessageChannel < `u`) {
        var A = new MessageChannel
          , j = A.port2;
        A.port1.onmessage = O,
        k = function() {
            j.postMessage(null)
        }
    } else
        k = function() {
            g(O, 0)
        }
        ;
    function M(e) {
        C = e,
        S || (S = !0,
        k())
    }
    function ee(t, n) {
        w = g(function() {
            t(e.unstable_now())
        }, n)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(e) {
        e.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        m || p || (m = !0,
        M(x))
    }
    ,
    e.unstable_forceFrameRate = function(e) {
        0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : T = 0 < e ? Math.floor(1e3 / e) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(c)
    }
    ,
    e.unstable_next = function(e) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var t = 3;
            break;
        default:
            t = f
        }
        var n = f;
        f = t;
        try {
            return e()
        } finally {
            f = n
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            e = 3
        }
        var n = f;
        f = e;
        try {
            return t()
        } finally {
            f = n
        }
    }
    ,
    e.unstable_scheduleCallback = function(r, i, a) {
        var o = e.unstable_now();
        switch (typeof a == `object` && a ? (a = a.delay,
        a = typeof a == `number` && 0 < a ? o + a : o) : a = o,
        r) {
        case 1:
            var s = -1;
            break;
        case 2:
            s = 250;
            break;
        case 5:
            s = 1073741823;
            break;
        case 4:
            s = 1e4;
            break;
        default:
            s = 5e3
        }
        return s = a + s,
        r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1
        },
        a > o ? (r.sortIndex = a,
        t(l, r),
        n(c) === null && r === n(l) && (h ? (_(w),
        w = -1) : h = !0,
        ee(b, a - o))) : (r.sortIndex = s,
        t(c, r),
        m || p || (m = !0,
        M(x))),
        r
    }
    ,
    e.unstable_shouldYield = D,
    e.unstable_wrapCallback = function(e) {
        var t = f;
        return function() {
            var n = f;
            f = t;
            try {
                return e.apply(this, arguments)
            } finally {
                f = n
            }
        }
    }
}
))
  , h = s(( (e, t) => {
    t.exports = m()
}
))
  , g = s((e => {
    var t = p()
      , n = h();
    function r(e) {
        for (var t = `https://reactjs.org/docs/error-decoder.html?invariant=` + e, n = 1; n < arguments.length; n++)
            t += `&args[]=` + encodeURIComponent(arguments[n]);
        return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
    }
    var i = new Set
      , a = {};
    function o(e, t) {
        s(e, t),
        s(e + `Capture`, t)
    }
    function s(e, t) {
        for (a[e] = t,
        e = 0; e < t.length; e++)
            i.add(t[e])
    }
    var c = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0)
      , l = Object.prototype.hasOwnProperty
      , u = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
      , d = {}
      , f = {};
    function m(e) {
        return l.call(f, e) ? !0 : l.call(d, e) ? !1 : u.test(e) ? f[e] = !0 : (d[e] = !0,
        !1)
    }
    function g(e, t, n, r) {
        if (n !== null && n.type === 0)
            return !1;
        switch (typeof t) {
        case `function`:
        case `symbol`:
            return !0;
        case `boolean`:
            return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5),
            e !== `data-` && e !== `aria-`) : !n.acceptsBooleans;
        default:
            return !1
        }
    }
    function _(e, t, n, r) {
        if (t == null || g(e, t, n, r))
            return !0;
        if (r)
            return !1;
        if (n !== null)
            switch (n.type) {
            case 3:
                return !t;
            case 4:
                return !1 === t;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
            }
        return !1
    }
    function v(e, t, n, r, i, a, o) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4,
        this.attributeName = r,
        this.attributeNamespace = i,
        this.mustUseProperty = n,
        this.propertyName = e,
        this.type = t,
        this.sanitizeURL = a,
        this.removeEmptyString = o
    }
    var y = {};
    `children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e) {
        y[e] = new v(e,0,!1,e,null,!1,!1)
    }),
    [[`acceptCharset`, `accept-charset`], [`className`, `class`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`]].forEach(function(e) {
        var t = e[0];
        y[t] = new v(t,1,!1,e[1],null,!1,!1)
    }),
    [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach(function(e) {
        y[e] = new v(e,2,!1,e.toLowerCase(),null,!1,!1)
    }),
    [`autoReverse`, `externalResourcesRequired`, `focusable`, `preserveAlpha`].forEach(function(e) {
        y[e] = new v(e,2,!1,e,null,!1,!1)
    }),
    `allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e) {
        y[e] = new v(e,3,!1,e.toLowerCase(),null,!1,!1)
    }),
    [`checked`, `multiple`, `muted`, `selected`].forEach(function(e) {
        y[e] = new v(e,3,!0,e,null,!1,!1)
    }),
    [`capture`, `download`].forEach(function(e) {
        y[e] = new v(e,4,!1,e,null,!1,!1)
    }),
    [`cols`, `rows`, `size`, `span`].forEach(function(e) {
        y[e] = new v(e,6,!1,e,null,!1,!1)
    }),
    [`rowSpan`, `start`].forEach(function(e) {
        y[e] = new v(e,5,!1,e.toLowerCase(),null,!1,!1)
    });
    var b = /[\-:]([a-z])/g;
    function x(e) {
        return e[1].toUpperCase()
    }
    `accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,null,!1,!1)
    }),
    `xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)
    }),
    [`xml:base`, `xml:lang`, `xml:space`].forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)
    }),
    [`tabIndex`, `crossOrigin`].forEach(function(e) {
        y[e] = new v(e,1,!1,e.toLowerCase(),null,!1,!1)
    }),
    y.xlinkHref = new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),
    [`src`, `href`, `action`, `formAction`].forEach(function(e) {
        y[e] = new v(e,1,!1,e.toLowerCase(),null,!0,!0)
    });
    function S(e, t, n, r) {
        var i = y.hasOwnProperty(t) ? y[t] : null;
        (i === null ? r || !(2 < t.length) || t[0] !== `o` && t[0] !== `O` || t[1] !== `n` && t[1] !== `N` : i.type !== 0) && (_(t, n, i, r) && (n = null),
        r || i === null ? m(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, `` + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : `` : n : (t = i.attributeName,
        r = i.attributeNamespace,
        n === null ? e.removeAttribute(t) : (i = i.type,
        n = i === 3 || i === 4 && !0 === n ? `` : `` + n,
        r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }
    var C = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
      , w = Symbol.for(`react.element`)
      , T = Symbol.for(`react.portal`)
      , E = Symbol.for(`react.fragment`)
      , D = Symbol.for(`react.strict_mode`)
      , O = Symbol.for(`react.profiler`)
      , k = Symbol.for(`react.provider`)
      , A = Symbol.for(`react.context`)
      , j = Symbol.for(`react.forward_ref`)
      , M = Symbol.for(`react.suspense`)
      , ee = Symbol.for(`react.suspense_list`)
      , N = Symbol.for(`react.memo`)
      , te = Symbol.for(`react.lazy`)
      , ne = Symbol.for(`react.offscreen`)
      , re = Symbol.iterator;
    function ie(e) {
        return typeof e != `object` || !e ? null : (e = re && e[re] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var P = Object.assign, ae;
    function oe(e) {
        if (ae === void 0)
            try {
                throw Error()
            } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                ae = t && t[1] || ``
            }
        return `
` + ae + e
    }
    var se = !1;
    function ce(e, t) {
        if (!e || se)
            return ``;
        se = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t)
                if (t = function() {
                    throw Error()
                }
                ,
                Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }),
                typeof Reflect == `object` && Reflect.construct) {
                    try {
                        Reflect.construct(t, [])
                    } catch (e) {
                        var r = e
                    }
                    Reflect.construct(e, [], t)
                } else {
                    try {
                        t.call()
                    } catch (e) {
                        r = e
                    }
                    e.call(t.prototype)
                }
            else {
                try {
                    throw Error()
                } catch (e) {
                    r = e
                }
                e()
            }
        } catch (t) {
            if (t && r && typeof t.stack == `string`) {
                for (var i = t.stack.split(`
`), a = r.stack.split(`
`), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s]; )
                    s--;
                for (; 1 <= o && 0 <= s; o--,
                s--)
                    if (i[o] !== a[s]) {
                        if (o !== 1 || s !== 1)
                            do
                                if (o--,
                                s--,
                                0 > s || i[o] !== a[s]) {
                                    var c = `
` + i[o].replace(` at new `, ` at `);
                                    return e.displayName && c.includes(`<anonymous>`) && (c = c.replace(`<anonymous>`, e.displayName)),
                                    c
                                }
                            while (1 <= o && 0 <= s);
                        break
                    }
            }
        } finally {
            se = !1,
            Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : ``) ? oe(e) : ``
    }
    function le(e) {
        switch (e.tag) {
        case 5:
            return oe(e.type);
        case 16:
            return oe(`Lazy`);
        case 13:
            return oe(`Suspense`);
        case 19:
            return oe(`SuspenseList`);
        case 0:
        case 2:
        case 15:
            return e = ce(e.type, !1),
            e;
        case 11:
            return e = ce(e.type.render, !1),
            e;
        case 1:
            return e = ce(e.type, !0),
            e;
        default:
            return ``
        }
    }
    function ue(e) {
        if (e == null)
            return null;
        if (typeof e == `function`)
            return e.displayName || e.name || null;
        if (typeof e == `string`)
            return e;
        switch (e) {
        case E:
            return `Fragment`;
        case T:
            return `Portal`;
        case O:
            return `Profiler`;
        case D:
            return `StrictMode`;
        case M:
            return `Suspense`;
        case ee:
            return `SuspenseList`
        }
        if (typeof e == `object`)
            switch (e.$$typeof) {
            case A:
                return (e.displayName || `Context`) + `.Consumer`;
            case k:
                return (e._context.displayName || `Context`) + `.Provider`;
            case j:
                var t = e.render;
                return e = e.displayName,
                e ||= (e = t.displayName || t.name || ``,
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`),
                e;
            case N:
                return t = e.displayName || null,
                t === null ? ue(e.type) || `Memo` : t;
            case te:
                t = e._payload,
                e = e._init;
                try {
                    return ue(e(t))
                } catch {}
            }
        return null
    }
    function F(e) {
        var t = e.type;
        switch (e.tag) {
        case 24:
            return `Cache`;
        case 9:
            return (t.displayName || `Context`) + `.Consumer`;
        case 10:
            return (t._context.displayName || `Context`) + `.Provider`;
        case 18:
            return `DehydratedFragment`;
        case 11:
            return e = t.render,
            e = e.displayName || e.name || ``,
            t.displayName || (e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`);
        case 7:
            return `Fragment`;
        case 5:
            return t;
        case 4:
            return `Portal`;
        case 3:
            return `Root`;
        case 6:
            return `Text`;
        case 16:
            return ue(t);
        case 8:
            return t === D ? `StrictMode` : `Mode`;
        case 22:
            return `Offscreen`;
        case 12:
            return `Profiler`;
        case 21:
            return `Scope`;
        case 13:
            return `Suspense`;
        case 19:
            return `SuspenseList`;
        case 25:
            return `TracingMarker`;
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == `function`)
                return t.displayName || t.name || null;
            if (typeof t == `string`)
                return t
        }
        return null
    }
    function de(e) {
        switch (typeof e) {
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
            return e;
        case `object`:
            return e;
        default:
            return ``
        }
    }
    function fe(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`)
    }
    function pe(e) {
        var t = fe(e) ? `checked` : `value`
          , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
          , r = `` + e[t];
        if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == `function` && typeof n.set == `function`) {
            var i = n.get
              , a = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(e) {
                    r = `` + e,
                    a.call(this, e)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }),
            {
                getValue: function() {
                    return r
                },
                setValue: function(e) {
                    r = `` + e
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function me(e) {
        e._valueTracker ||= pe(e)
    }
    function he(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , r = ``;
        return e && (r = fe(e) ? e.checked ? `true` : `false` : e.value),
        e = r,
        e === n ? !1 : (t.setValue(e),
        !0)
    }
    function ge(e) {
        if (e ||= typeof document < `u` ? document : void 0,
        e === void 0)
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    function _e(e, t) {
        var n = t.checked;
        return P({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        })
    }
    function ve(e, t) {
        var n = t.defaultValue == null ? `` : t.defaultValue
          , r = t.checked == null ? t.defaultChecked : t.checked;
        n = de(t.value == null ? n : t.value),
        e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === `checkbox` || t.type === `radio` ? t.checked != null : t.value != null
        }
    }
    function ye(e, t) {
        t = t.checked,
        t != null && S(e, `checked`, t, !1)
    }
    function be(e, t) {
        ye(e, t);
        var n = de(t.value)
          , r = t.type;
        if (n != null)
            r === `number` ? (n === 0 && e.value === `` || e.value != n) && (e.value = `` + n) : e.value !== `` + n && (e.value = `` + n);
        else if (r === `submit` || r === `reset`) {
            e.removeAttribute(`value`);
            return
        }
        t.hasOwnProperty(`value`) ? Se(e, t.type, n) : t.hasOwnProperty(`defaultValue`) && Se(e, t.type, de(t.defaultValue)),
        t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }
    function xe(e, t, n) {
        if (t.hasOwnProperty(`value`) || t.hasOwnProperty(`defaultValue`)) {
            var r = t.type;
            if (!(r !== `submit` && r !== `reset` || t.value !== void 0 && t.value !== null))
                return;
            t = `` + e._wrapperState.initialValue,
            n || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        n = e.name,
        n !== `` && (e.name = ``),
        e.defaultChecked = !!e._wrapperState.initialChecked,
        n !== `` && (e.name = n)
    }
    function Se(e, t, n) {
        (t !== `number` || ge(e.ownerDocument) !== e) && (n == null ? e.defaultValue = `` + e._wrapperState.initialValue : e.defaultValue !== `` + n && (e.defaultValue = `` + n))
    }
    var Ce = Array.isArray;
    function we(e, t, n, r) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t[`$` + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty(`$` + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && r && (e[n].defaultSelected = !0)
        } else {
            for (n = `` + de(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    r && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function Te(e, t) {
        if (t.dangerouslySetInnerHTML != null)
            throw Error(r(91));
        return P({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: `` + e._wrapperState.initialValue
        })
    }
    function Ee(e, t) {
        var n = t.value;
        if (n == null) {
            if (n = t.children,
            t = t.defaultValue,
            n != null) {
                if (t != null)
                    throw Error(r(92));
                if (Ce(n)) {
                    if (1 < n.length)
                        throw Error(r(93));
                    n = n[0]
                }
                t = n
            }
            t ??= ``,
            n = t
        }
        e._wrapperState = {
            initialValue: de(n)
        }
    }
    function De(e, t) {
        var n = de(t.value)
          , r = de(t.defaultValue);
        n != null && (n = `` + n,
        n !== e.value && (e.value = n),
        t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
        r != null && (e.defaultValue = `` + r)
    }
    function Oe(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== `` && t !== null && (e.value = t)
    }
    function ke(e) {
        switch (e) {
        case `svg`:
            return `http://www.w3.org/2000/svg`;
        case `math`:
            return `http://www.w3.org/1998/Math/MathML`;
        default:
            return `http://www.w3.org/1999/xhtml`
        }
    }
    function Ae(e, t) {
        return e == null || e === `http://www.w3.org/1999/xhtml` ? ke(t) : e === `http://www.w3.org/2000/svg` && t === `foreignObject` ? `http://www.w3.org/1999/xhtml` : e
    }
    var je, Me = function(e) {
        return typeof MSApp < `u` && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
            MSApp.execUnsafeLocalFunction(function() {
                return e(t, n, r, i)
            })
        }
        : e
    }(function(e, t) {
        if (e.namespaceURI !== `http://www.w3.org/2000/svg` || `innerHTML`in e)
            e.innerHTML = t;
        else {
            for (je ||= document.createElement(`div`),
            je.innerHTML = `<svg>` + t.valueOf().toString() + `</svg>`,
            t = je.firstChild; e.firstChild; )
                e.removeChild(e.firstChild);
            for (; t.firstChild; )
                e.appendChild(t.firstChild)
        }
    });
    function Ne(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var Pe = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    }
      , Fe = [`Webkit`, `ms`, `Moz`, `O`];
    Object.keys(Pe).forEach(function(e) {
        Fe.forEach(function(t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1),
            Pe[t] = Pe[e]
        })
    });
    function Ie(e, t, n) {
        return t == null || typeof t == `boolean` || t === `` ? `` : n || typeof t != `number` || t === 0 || Pe.hasOwnProperty(e) && Pe[e] ? (`` + t).trim() : t + `px`
    }
    function Le(e, t) {
        for (var n in e = e.style,
        t)
            if (t.hasOwnProperty(n)) {
                var r = n.indexOf(`--`) === 0
                  , i = Ie(n, t[n], r);
                n === `float` && (n = `cssFloat`),
                r ? e.setProperty(n, i) : e[n] = i
            }
    }
    var Re = P({
        menuitem: !0
    }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });
    function I(e, t) {
        if (t) {
            if (Re[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
                throw Error(r(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null)
                    throw Error(r(60));
                if (typeof t.dangerouslySetInnerHTML != `object` || !(`__html`in t.dangerouslySetInnerHTML))
                    throw Error(r(61))
            }
            if (t.style != null && typeof t.style != `object`)
                throw Error(r(62))
        }
    }
    function ze(e, t) {
        if (e.indexOf(`-`) === -1)
            return typeof t.is == `string`;
        switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
            return !1;
        default:
            return !0
        }
    }
    var Be = null;
    function Ve(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var He = null
      , Ue = null
      , We = null;
    function Ge(e) {
        if (e = Ui(e)) {
            if (typeof He != `function`)
                throw Error(r(280));
            var t = e.stateNode;
            t && (t = Gi(t),
            He(e.stateNode, e.type, t))
        }
    }
    function Ke(e) {
        Ue ? We ? We.push(e) : We = [e] : Ue = e
    }
    function qe() {
        if (Ue) {
            var e = Ue
              , t = We;
            if (We = Ue = null,
            Ge(e),
            t)
                for (e = 0; e < t.length; e++)
                    Ge(t[e])
        }
    }
    function Je(e, t) {
        return e(t)
    }
    function Ye() {}
    var Xe = !1;
    function Ze(e, t, n) {
        if (Xe)
            return e(t, n);
        Xe = !0;
        try {
            return Je(e, t, n)
        } finally {
            Xe = !1,
            (Ue !== null || We !== null) && (Ye(),
            qe())
        }
    }
    function Qe(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var i = Gi(n);
        if (i === null)
            return null;
        n = i[t];
        a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
            (i = !i.disabled) || (e = e.type,
            i = !(e === `button` || e === `input` || e === `select` || e === `textarea`)),
            e = !i;
            break a;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != `function`)
            throw Error(r(231, t, typeof n));
        return n
    }
    var $e = !1;
    if (c)
        try {
            var et = {};
            Object.defineProperty(et, "passive", {
                get: function() {
                    $e = !0
                }
            }),
            window.addEventListener(`test`, et, et),
            window.removeEventListener(`test`, et, et)
        } catch {
            $e = !1
        }
    function tt(e, t, n, r, i, a, o, s, c) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, l)
        } catch (e) {
            this.onError(e)
        }
    }
    var nt = !1
      , rt = null
      , it = !1
      , at = null
      , ot = {
        onError: function(e) {
            nt = !0,
            rt = e
        }
    };
    function st(e, t, n, r, i, a, o, s, c) {
        nt = !1,
        rt = null,
        tt.apply(ot, arguments)
    }
    function ct(e, t, n, i, a, o, s, c, l) {
        if (st.apply(this, arguments),
        nt) {
            if (nt) {
                var u = rt;
                nt = !1,
                rt = null
            } else
                throw Error(r(198));
            it || (it = !0,
            at = u)
        }
    }
    function lt(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                t.flags & 4098 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function ut(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function dt(e) {
        if (lt(e) !== e)
            throw Error(r(188))
    }
    function ft(e) {
        var t = e.alternate;
        if (!t) {
            if (t = lt(e),
            t === null)
                throw Error(r(188));
            return t === e ? e : null
        }
        for (var n = e, i = t; ; ) {
            var a = n.return;
            if (a === null)
                break;
            var o = a.alternate;
            if (o === null) {
                if (i = a.return,
                i !== null) {
                    n = i;
                    continue
                }
                break
            }
            if (a.child === o.child) {
                for (o = a.child; o; ) {
                    if (o === n)
                        return dt(a),
                        e;
                    if (o === i)
                        return dt(a),
                        t;
                    o = o.sibling
                }
                throw Error(r(188))
            }
            if (n.return !== i.return)
                n = a,
                i = o;
            else {
                for (var s = !1, c = a.child; c; ) {
                    if (c === n) {
                        s = !0,
                        n = a,
                        i = o;
                        break
                    }
                    if (c === i) {
                        s = !0,
                        i = a,
                        n = o;
                        break
                    }
                    c = c.sibling
                }
                if (!s) {
                    for (c = o.child; c; ) {
                        if (c === n) {
                            s = !0,
                            n = o,
                            i = a;
                            break
                        }
                        if (c === i) {
                            s = !0,
                            i = o,
                            n = a;
                            break
                        }
                        c = c.sibling
                    }
                    if (!s)
                        throw Error(r(189))
                }
            }
            if (n.alternate !== i)
                throw Error(r(190))
        }
        if (n.tag !== 3)
            throw Error(r(188));
        return n.stateNode.current === n ? e : t
    }
    function pt(e) {
        return e = ft(e),
        e === null ? null : mt(e)
    }
    function mt(e) {
        if (e.tag === 5 || e.tag === 6)
            return e;
        for (e = e.child; e !== null; ) {
            var t = mt(e);
            if (t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var ht = n.unstable_scheduleCallback
      , gt = n.unstable_cancelCallback
      , _t = n.unstable_shouldYield
      , vt = n.unstable_requestPaint
      , yt = n.unstable_now
      , bt = n.unstable_getCurrentPriorityLevel
      , xt = n.unstable_ImmediatePriority
      , St = n.unstable_UserBlockingPriority
      , Ct = n.unstable_NormalPriority
      , wt = n.unstable_LowPriority
      , Tt = n.unstable_IdlePriority
      , Et = null
      , Dt = null;
    function Ot(e) {
        if (Dt && typeof Dt.onCommitFiberRoot == `function`)
            try {
                Dt.onCommitFiberRoot(Et, e, void 0, (e.current.flags & 128) == 128)
            } catch {}
    }
    var kt = Math.clz32 ? Math.clz32 : Mt
      , At = Math.log
      , jt = Math.LN2;
    function Mt(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (At(e) / jt | 0) | 0
    }
    var Nt = 64
      , Pt = 4194304;
    function Ft(e) {
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
        }
    }
    function It(e, t) {
        var n = e.pendingLanes;
        if (n === 0)
            return 0;
        var r = 0
          , i = e.suspendedLanes
          , a = e.pingedLanes
          , o = n & 268435455;
        if (o !== 0) {
            var s = o & ~i;
            s === 0 ? (a &= o,
            a !== 0 && (r = Ft(a))) : r = Ft(s)
        } else
            o = n & ~i,
            o === 0 ? a !== 0 && (r = Ft(a)) : r = Ft(o);
        if (r === 0)
            return 0;
        if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r,
        a = t & -t,
        i >= a || i === 16 && a & 4194240))
            return t;
        if (r & 4 && (r |= n & 16),
        t = e.entangledLanes,
        t !== 0)
            for (e = e.entanglements,
            t &= r; 0 < t; )
                n = 31 - kt(t),
                i = 1 << n,
                r |= e[n],
                t &= ~i;
        return r
    }
    function Lt(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Rt(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
            var o = 31 - kt(a)
              , s = 1 << o
              , c = i[o];
            c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Lt(s, t)) : c <= t && (e.expiredLanes |= s),
            a &= ~s
        }
    }
    function zt(e) {
        return e = e.pendingLanes & -1073741825,
        e === 0 ? e & 1073741824 ? 1073741824 : 0 : e
    }
    function Bt() {
        var e = Nt;
        return Nt <<= 1,
        !(Nt & 4194240) && (Nt = 64),
        e
    }
    function Vt(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function Ht(e, t, n) {
        e.pendingLanes |= t,
        t !== 536870912 && (e.suspendedLanes = 0,
        e.pingedLanes = 0),
        e = e.eventTimes,
        t = 31 - kt(t),
        e[t] = n
    }
    function Ut(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.expiredLanes &= t,
        e.mutableReadLanes &= t,
        e.entangledLanes &= t,
        t = e.entanglements;
        var r = e.eventTimes;
        for (e = e.expirationTimes; 0 < n; ) {
            var i = 31 - kt(n)
              , a = 1 << i;
            t[i] = 0,
            r[i] = -1,
            e[i] = -1,
            n &= ~a
        }
    }
    function Wt(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var r = 31 - kt(n)
              , i = 1 << r;
            i & t | e[r] & t && (e[r] |= t),
            n &= ~i
        }
    }
    var L = 0;
    function Gt(e) {
        return e &= -e,
        1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
    }
    var Kt, qt, Jt, Yt, Xt, Zt = !1, R = [], Qt = null, $t = null, en = null, tn = new Map, nn = new Map, rn = [], an = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);
    function on(e, t) {
        switch (e) {
        case `focusin`:
        case `focusout`:
            Qt = null;
            break;
        case `dragenter`:
        case `dragleave`:
            $t = null;
            break;
        case `mouseover`:
        case `mouseout`:
            en = null;
            break;
        case `pointerover`:
        case `pointerout`:
            tn.delete(t.pointerId);
            break;
        case `gotpointercapture`:
        case `lostpointercapture`:
            nn.delete(t.pointerId)
        }
    }
    function sn(e, t, n, r, i, a) {
        return e === null || e.nativeEvent !== a ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i]
        },
        t !== null && (t = Ui(t),
        t !== null && qt(t)),
        e) : (e.eventSystemFlags |= r,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function cn(e, t, n, r, i) {
        switch (t) {
        case `focusin`:
            return Qt = sn(Qt, e, t, n, r, i),
            !0;
        case `dragenter`:
            return $t = sn($t, e, t, n, r, i),
            !0;
        case `mouseover`:
            return en = sn(en, e, t, n, r, i),
            !0;
        case `pointerover`:
            var a = i.pointerId;
            return tn.set(a, sn(tn.get(a) || null, e, t, n, r, i)),
            !0;
        case `gotpointercapture`:
            return a = i.pointerId,
            nn.set(a, sn(nn.get(a) || null, e, t, n, r, i)),
            !0
        }
        return !1
    }
    function ln(e) {
        var t = Hi(e.target);
        if (t !== null) {
            var n = lt(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = ut(n),
                    t !== null) {
                        e.blockedOn = t,
                        Xt(e.priority, function() {
                            Jt(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function un(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = xn(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var r = new n.constructor(n.type,n);
                Be = r,
                n.target.dispatchEvent(r),
                Be = null
            } else
                return t = Ui(n),
                t !== null && qt(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function dn(e, t, n) {
        un(e) && n.delete(t)
    }
    function fn() {
        Zt = !1,
        Qt !== null && un(Qt) && (Qt = null),
        $t !== null && un($t) && ($t = null),
        en !== null && un(en) && (en = null),
        tn.forEach(dn),
        nn.forEach(dn)
    }
    function pn(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        Zt || (Zt = !0,
        n.unstable_scheduleCallback(n.unstable_NormalPriority, fn)))
    }
    function mn(e) {
        function t(t) {
            return pn(t, e)
        }
        if (0 < R.length) {
            pn(R[0], e);
            for (var n = 1; n < R.length; n++) {
                var r = R[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
        }
        for (Qt !== null && pn(Qt, e),
        $t !== null && pn($t, e),
        en !== null && pn(en, e),
        tn.forEach(t),
        nn.forEach(t),
        n = 0; n < rn.length; n++)
            r = rn[n],
            r.blockedOn === e && (r.blockedOn = null);
        for (; 0 < rn.length && (n = rn[0],
        n.blockedOn === null); )
            ln(n),
            n.blockedOn === null && rn.shift()
    }
    var hn = C.ReactCurrentBatchConfig
      , gn = !0;
    function _n(e, t, n, r) {
        var i = L
          , a = hn.transition;
        hn.transition = null;
        try {
            L = 1,
            yn(e, t, n, r)
        } finally {
            L = i,
            hn.transition = a
        }
    }
    function vn(e, t, n, r) {
        var i = L
          , a = hn.transition;
        hn.transition = null;
        try {
            L = 4,
            yn(e, t, n, r)
        } finally {
            L = i,
            hn.transition = a
        }
    }
    function yn(e, t, n, r) {
        if (gn) {
            var i = xn(e, t, n, r);
            if (i === null)
                mi(e, t, r, bn, n),
                on(e, r);
            else if (cn(i, e, t, n, r))
                r.stopPropagation();
            else if (on(e, r),
            t & 4 && -1 < an.indexOf(e)) {
                for (; i !== null; ) {
                    var a = Ui(i);
                    if (a !== null && Kt(a),
                    a = xn(e, t, n, r),
                    a === null && mi(e, t, r, bn, n),
                    a === i)
                        break;
                    i = a
                }
                i !== null && r.stopPropagation()
            } else
                mi(e, t, r, null, n)
        }
    }
    var bn = null;
    function xn(e, t, n, r) {
        if (bn = null,
        e = Ve(r),
        e = Hi(e),
        e !== null)
            if (t = lt(e),
            t === null)
                e = null;
            else if (n = t.tag,
            n === 13) {
                if (e = ut(t),
                e !== null)
                    return e;
                e = null
            } else if (n === 3) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                    return t.tag === 3 ? t.stateNode.containerInfo : null;
                e = null
            } else
                t !== e && (e = null);
        return bn = e,
        null
    }
    function Sn(e) {
        switch (e) {
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
            return 1;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `toggle`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
            return 4;
        case `message`:
            switch (bt()) {
            case xt:
                return 1;
            case St:
                return 4;
            case Ct:
            case wt:
                return 16;
            case Tt:
                return 536870912;
            default:
                return 16
            }
        default:
            return 16
        }
    }
    var Cn = null
      , wn = null
      , Tn = null;
    function En() {
        if (Tn)
            return Tn;
        var e, t = wn, n = t.length, r, i = `value`in Cn ? Cn.value : Cn.textContent, a = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var o = n - e;
        for (r = 1; r <= o && t[n - r] === i[a - r]; r++)
            ;
        return Tn = i.slice(e, 1 < r ? 1 - r : void 0)
    }
    function Dn(e) {
        var t = e.keyCode;
        return `charCode`in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function On() {
        return !0
    }
    function kn() {
        return !1
    }
    function An(e) {
        function t(t, n, r, i, a) {
            for (var o in this._reactName = t,
            this._targetInst = r,
            this.type = n,
            this.nativeEvent = i,
            this.target = a,
            this.currentTarget = null,
            e)
                e.hasOwnProperty(o) && (t = e[o],
                this[o] = t ? t(i) : i[o]);
            return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? On : kn,
            this.isPropagationStopped = kn,
            this
        }
        return P(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1),
                this.isDefaultPrevented = On)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
                this.isPropagationStopped = On)
            },
            persist: function() {},
            isPersistent: On
        }),
        t
    }
    var jn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, Mn = An(jn), Nn = P({}, jn, {
        view: 0,
        detail: 0
    }), Pn = An(Nn), Fn, In, Ln, Rn = P({}, Nn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Yn,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return `movementX`in e ? e.movementX : (e !== Ln && (Ln && e.type === `mousemove` ? (Fn = e.screenX - Ln.screenX,
            In = e.screenY - Ln.screenY) : In = Fn = 0,
            Ln = e),
            Fn)
        },
        movementY: function(e) {
            return `movementY`in e ? e.movementY : In
        }
    }), zn = An(Rn), Bn = An(P({}, Rn, {
        dataTransfer: 0
    })), Vn = An(P({}, Nn, {
        relatedTarget: 0
    })), Hn = An(P({}, jn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })), Un = An(P({}, jn, {
        clipboardData: function(e) {
            return `clipboardData`in e ? e.clipboardData : window.clipboardData
        }
    })), Wn = An(P({}, jn, {
        data: 0
    })), Gn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
    }, Kn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
    }, qn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
    };
    function Jn(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = qn[e]) ? !!t[e] : !1
    }
    function Yn() {
        return Jn
    }
    var Xn = An(P({}, Nn, {
        key: function(e) {
            if (e.key) {
                var t = Gn[e.key] || e.key;
                if (t !== `Unidentified`)
                    return t
            }
            return e.type === `keypress` ? (e = Dn(e),
            e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Kn[e.keyCode] || `Unidentified` : ``
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Yn,
        charCode: function(e) {
            return e.type === `keypress` ? Dn(e) : 0
        },
        keyCode: function(e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === `keypress` ? Dn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        }
    }))
      , Zn = An(P({}, Rn, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }))
      , Qn = An(P({}, Nn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Yn
    }))
      , $n = An(P({}, jn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }))
      , er = An(P({}, Rn, {
        deltaX: function(e) {
            return `deltaX`in e ? e.deltaX : `wheelDeltaX`in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return `deltaY`in e ? e.deltaY : `wheelDeltaY`in e ? -e.wheelDeltaY : `wheelDelta`in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }))
      , tr = [9, 13, 27, 32]
      , nr = c && `CompositionEvent`in window
      , rr = null;
    c && `documentMode`in document && (rr = document.documentMode);
    var ir = c && `TextEvent`in window && !rr
      , ar = c && (!nr || rr && 8 < rr && 11 >= rr)
      , or = ` `
      , sr = !1;
    function cr(e, t) {
        switch (e) {
        case `keyup`:
            return tr.indexOf(t.keyCode) !== -1;
        case `keydown`:
            return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
            return !0;
        default:
            return !1
        }
    }
    function lr(e) {
        return e = e.detail,
        typeof e == `object` && `data`in e ? e.data : null
    }
    var ur = !1;
    function dr(e, t) {
        switch (e) {
        case `compositionend`:
            return lr(t);
        case `keypress`:
            return t.which === 32 ? (sr = !0,
            or) : null;
        case `textInput`:
            return e = t.data,
            e === or && sr ? null : e;
        default:
            return null
        }
    }
    function fr(e, t) {
        if (ur)
            return e === `compositionend` || !nr && cr(e, t) ? (e = En(),
            Tn = wn = Cn = null,
            ur = !1,
            e) : null;
        switch (e) {
        case `paste`:
            return null;
        case `keypress`:
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case `compositionend`:
            return ar && t.locale !== `ko` ? null : t.data;
        default:
            return null
        }
    }
    var pr = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function mr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === `input` ? !!pr[e.type] : t === `textarea`
    }
    function hr(e, t, n, r) {
        Ke(r),
        t = gi(t, `onChange`),
        0 < t.length && (n = new Mn(`onChange`,`change`,null,n,r),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var gr = null
      , _r = null;
    function vr(e) {
        li(e, 0)
    }
    function yr(e) {
        if (he(Wi(e)))
            return e
    }
    function br(e, t) {
        if (e === `change`)
            return t
    }
    var xr = !1;
    if (c) {
        var Sr;
        if (c) {
            var Cr = `oninput`in document;
            if (!Cr) {
                var wr = document.createElement(`div`);
                wr.setAttribute(`oninput`, `return;`),
                Cr = typeof wr.oninput == `function`
            }
            Sr = Cr
        } else
            Sr = !1;
        xr = Sr && (!document.documentMode || 9 < document.documentMode)
    }
    function Tr() {
        gr && (gr.detachEvent(`onpropertychange`, Er),
        _r = gr = null)
    }
    function Er(e) {
        if (e.propertyName === `value` && yr(_r)) {
            var t = [];
            hr(t, _r, e, Ve(e)),
            Ze(vr, t)
        }
    }
    function Dr(e, t, n) {
        e === `focusin` ? (Tr(),
        gr = t,
        _r = n,
        gr.attachEvent(`onpropertychange`, Er)) : e === `focusout` && Tr()
    }
    function Or(e) {
        if (e === `selectionchange` || e === `keyup` || e === `keydown`)
            return yr(_r)
    }
    function kr(e, t) {
        if (e === `click`)
            return yr(t)
    }
    function Ar(e, t) {
        if (e === `input` || e === `change`)
            return yr(t)
    }
    function jr(e, t) {
        return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
    }
    var Mr = typeof Object.is == `function` ? Object.is : jr;
    function Nr(e, t) {
        if (Mr(e, t))
            return !0;
        if (typeof e != `object` || !e || typeof t != `object` || !t)
            return !1;
        var n = Object.keys(e)
          , r = Object.keys(t);
        if (n.length !== r.length)
            return !1;
        for (r = 0; r < n.length; r++) {
            var i = n[r];
            if (!l.call(t, i) || !Mr(e[i], t[i]))
                return !1
        }
        return !0
    }
    function Pr(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Fr(e, t) {
        var n = Pr(e);
        e = 0;
        for (var r; n; ) {
            if (n.nodeType === 3) {
                if (r = e + n.textContent.length,
                e <= t && r >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = r
            }
            a: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break a
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Pr(n)
        }
    }
    function Ir(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ir(e, t.parentNode) : `contains`in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function Lr() {
        for (var e = window, t = ge(); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == `string`
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = ge(e.document)
        }
        return t
    }
    function Rr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`)
    }
    function zr(e) {
        var t = Lr()
          , n = e.focusedElem
          , r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && Ir(n.ownerDocument.documentElement, n)) {
            if (r !== null && Rr(n)) {
                if (t = r.start,
                e = r.end,
                e === void 0 && (e = t),
                `selectionStart`in n)
                    n.selectionStart = t,
                    n.selectionEnd = Math.min(e, n.value.length);
                else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
                e.getSelection) {
                    e = e.getSelection();
                    var i = n.textContent.length
                      , a = Math.min(r.start, i);
                    r = r.end === void 0 ? a : Math.min(r.end, i),
                    !e.extend && a > r && (i = r,
                    r = a,
                    a = i),
                    i = Fr(n, a);
                    var o = Fr(n, r);
                    i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                    t.setStart(i.node, i.offset),
                    e.removeAllRanges(),
                    a > r ? (e.addRange(t),
                    e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                    e.addRange(t)))
                }
            }
            for (t = [],
            e = n; e = e.parentNode; )
                e.nodeType === 1 && t.push({
                    element: e,
                    left: e.scrollLeft,
                    top: e.scrollTop
                });
            for (typeof n.focus == `function` && n.focus(),
            n = 0; n < t.length; n++)
                e = t[n],
                e.element.scrollLeft = e.left,
                e.element.scrollTop = e.top
        }
    }
    var Br = c && `documentMode`in document && 11 >= document.documentMode
      , Vr = null
      , Hr = null
      , Ur = null
      , Wr = !1;
    function Gr(e, t, n) {
        var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        Wr || Vr == null || Vr !== ge(r) || (r = Vr,
        `selectionStart`in r && Rr(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
        r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }),
        Ur && Nr(Ur, r) || (Ur = r,
        r = gi(Hr, `onSelect`),
        0 < r.length && (t = new Mn(`onSelect`,`select`,null,t,n),
        e.push({
            event: t,
            listeners: r
        }),
        t.target = Vr)))
    }
    function Kr(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n[`Webkit` + e] = `webkit` + t,
        n[`Moz` + e] = `moz` + t,
        n
    }
    var qr = {
        animationend: Kr(`Animation`, `AnimationEnd`),
        animationiteration: Kr(`Animation`, `AnimationIteration`),
        animationstart: Kr(`Animation`, `AnimationStart`),
        transitionend: Kr(`Transition`, `TransitionEnd`)
    }
      , Jr = {}
      , Yr = {};
    c && (Yr = document.createElement(`div`).style,
    `AnimationEvent`in window || (delete qr.animationend.animation,
    delete qr.animationiteration.animation,
    delete qr.animationstart.animation),
    `TransitionEvent`in window || delete qr.transitionend.transition);
    function Xr(e) {
        if (Jr[e])
            return Jr[e];
        if (!qr[e])
            return e;
        var t = qr[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Yr)
                return Jr[e] = t[n];
        return e
    }
    var Zr = Xr(`animationend`)
      , Qr = Xr(`animationiteration`)
      , $r = Xr(`animationstart`)
      , ei = Xr(`transitionend`)
      , ti = new Map
      , ni = `abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
    function ri(e, t) {
        ti.set(e, t),
        o(t, [e])
    }
    for (var ii = 0; ii < ni.length; ii++) {
        var ai = ni[ii];
        ri(ai.toLowerCase(), `on` + (ai[0].toUpperCase() + ai.slice(1)))
    }
    ri(Zr, `onAnimationEnd`),
    ri(Qr, `onAnimationIteration`),
    ri($r, `onAnimationStart`),
    ri(`dblclick`, `onDoubleClick`),
    ri(`focusin`, `onFocus`),
    ri(`focusout`, `onBlur`),
    ri(ei, `onTransitionEnd`),
    s(`onMouseEnter`, [`mouseout`, `mouseover`]),
    s(`onMouseLeave`, [`mouseout`, `mouseover`]),
    s(`onPointerEnter`, [`pointerout`, `pointerover`]),
    s(`onPointerLeave`, [`pointerout`, `pointerover`]),
    o(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)),
    o(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),
    o(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
    o(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)),
    o(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)),
    o(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
    var oi = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `)
      , si = new Set(`cancel close invalid load scroll toggle`.split(` `).concat(oi));
    function ci(e, t, n) {
        var r = e.type || `unknown-event`;
        e.currentTarget = n,
        ct(r, t, void 0, e),
        e.currentTarget = null
    }
    function li(e, t) {
        t = (t & 4) != 0;
        for (var n = 0; n < e.length; n++) {
            var r = e[n]
              , i = r.event;
            r = r.listeners;
            a: {
                var a = void 0;
                if (t)
                    for (var o = r.length - 1; 0 <= o; o--) {
                        var s = r[o]
                          , c = s.instance
                          , l = s.currentTarget;
                        if (s = s.listener,
                        c !== a && i.isPropagationStopped())
                            break a;
                        ci(i, s, l),
                        a = c
                    }
                else
                    for (o = 0; o < r.length; o++) {
                        if (s = r[o],
                        c = s.instance,
                        l = s.currentTarget,
                        s = s.listener,
                        c !== a && i.isPropagationStopped())
                            break a;
                        ci(i, s, l),
                        a = c
                    }
            }
        }
        if (it)
            throw e = at,
            it = !1,
            at = null,
            e
    }
    function z(e, t) {
        var n = t[zi];
        n === void 0 && (n = t[zi] = new Set);
        var r = e + `__bubble`;
        n.has(r) || (pi(t, e, 2, !1),
        n.add(r))
    }
    function ui(e, t, n) {
        var r = 0;
        t && (r |= 4),
        pi(n, e, r, t)
    }
    var di = `_reactListening` + Math.random().toString(36).slice(2);
    function fi(e) {
        if (!e[di]) {
            e[di] = !0,
            i.forEach(function(t) {
                t !== `selectionchange` && (si.has(t) || ui(t, !1, e),
                ui(t, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[di] || (t[di] = !0,
            ui(`selectionchange`, !1, t))
        }
    }
    function pi(e, t, n, r) {
        switch (Sn(t)) {
        case 1:
            var i = _n;
            break;
        case 4:
            i = vn;
            break;
        default:
            i = yn
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !$e || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0),
        r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
            passive: i
        })
    }
    function mi(e, t, n, r, i) {
        var a = r;
        if (!(t & 1) && !(t & 2) && r !== null)
            a: for (; ; ) {
                if (r === null)
                    return;
                var o = r.tag;
                if (o === 3 || o === 4) {
                    var s = r.stateNode.containerInfo;
                    if (s === i || s.nodeType === 8 && s.parentNode === i)
                        break;
                    if (o === 4)
                        for (o = r.return; o !== null; ) {
                            var c = o.tag;
                            if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo,
                            c === i || c.nodeType === 8 && c.parentNode === i))
                                return;
                            o = o.return
                        }
                    for (; s !== null; ) {
                        if (o = Hi(s),
                        o === null)
                            return;
                        if (c = o.tag,
                        c === 5 || c === 6) {
                            r = a = o;
                            continue a
                        }
                        s = s.parentNode
                    }
                }
                r = r.return
            }
        Ze(function() {
            var r = a
              , i = Ve(n)
              , o = [];
            a: {
                var s = ti.get(e);
                if (s !== void 0) {
                    var c = Mn
                      , l = e;
                    switch (e) {
                    case `keypress`:
                        if (Dn(n) === 0)
                            break a;
                    case `keydown`:
                    case `keyup`:
                        c = Xn;
                        break;
                    case `focusin`:
                        l = `focus`,
                        c = Vn;
                        break;
                    case `focusout`:
                        l = `blur`,
                        c = Vn;
                        break;
                    case `beforeblur`:
                    case `afterblur`:
                        c = Vn;
                        break;
                    case `click`:
                        if (n.button === 2)
                            break a;
                    case `auxclick`:
                    case `dblclick`:
                    case `mousedown`:
                    case `mousemove`:
                    case `mouseup`:
                    case `mouseout`:
                    case `mouseover`:
                    case `contextmenu`:
                        c = zn;
                        break;
                    case `drag`:
                    case `dragend`:
                    case `dragenter`:
                    case `dragexit`:
                    case `dragleave`:
                    case `dragover`:
                    case `dragstart`:
                    case `drop`:
                        c = Bn;
                        break;
                    case `touchcancel`:
                    case `touchend`:
                    case `touchmove`:
                    case `touchstart`:
                        c = Qn;
                        break;
                    case Zr:
                    case Qr:
                    case $r:
                        c = Hn;
                        break;
                    case ei:
                        c = $n;
                        break;
                    case `scroll`:
                        c = Pn;
                        break;
                    case `wheel`:
                        c = er;
                        break;
                    case `copy`:
                    case `cut`:
                    case `paste`:
                        c = Un;
                        break;
                    case `gotpointercapture`:
                    case `lostpointercapture`:
                    case `pointercancel`:
                    case `pointerdown`:
                    case `pointermove`:
                    case `pointerout`:
                    case `pointerover`:
                    case `pointerup`:
                        c = Zn
                    }
                    var u = (t & 4) != 0
                      , d = !u && e === `scroll`
                      , f = u ? s === null ? null : s + `Capture` : s;
                    u = [];
                    for (var p = r, m; p !== null; ) {
                        m = p;
                        var h = m.stateNode;
                        if (m.tag === 5 && h !== null && (m = h,
                        f !== null && (h = Qe(p, f),
                        h != null && u.push(hi(p, h, m)))),
                        d)
                            break;
                        p = p.return
                    }
                    0 < u.length && (s = new c(s,l,null,n,i),
                    o.push({
                        event: s,
                        listeners: u
                    }))
                }
            }
            if (!(t & 7)) {
                a: {
                    if (s = e === `mouseover` || e === `pointerover`,
                    c = e === `mouseout` || e === `pointerout`,
                    s && n !== Be && (l = n.relatedTarget || n.fromElement) && (Hi(l) || l[Ri]))
                        break a;
                    if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window,
                    c ? (l = n.relatedTarget || n.toElement,
                    c = r,
                    l = l ? Hi(l) : null,
                    l !== null && (d = lt(l),
                    l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null,
                    l = r),
                    c !== l)) {
                        if (u = zn,
                        h = `onMouseLeave`,
                        f = `onMouseEnter`,
                        p = `mouse`,
                        (e === `pointerout` || e === `pointerover`) && (u = Zn,
                        h = `onPointerLeave`,
                        f = `onPointerEnter`,
                        p = `pointer`),
                        d = c == null ? s : Wi(c),
                        m = l == null ? s : Wi(l),
                        s = new u(h,p + `leave`,c,n,i),
                        s.target = d,
                        s.relatedTarget = m,
                        h = null,
                        Hi(i) === r && (u = new u(f,p + `enter`,l,n,i),
                        u.target = m,
                        u.relatedTarget = d,
                        h = u),
                        d = h,
                        c && l)
                            b: {
                                for (u = c,
                                f = l,
                                p = 0,
                                m = u; m; m = _i(m))
                                    p++;
                                for (m = 0,
                                h = f; h; h = _i(h))
                                    m++;
                                for (; 0 < p - m; )
                                    u = _i(u),
                                    p--;
                                for (; 0 < m - p; )
                                    f = _i(f),
                                    m--;
                                for (; p--; ) {
                                    if (u === f || f !== null && u === f.alternate)
                                        break b;
                                    u = _i(u),
                                    f = _i(f)
                                }
                                u = null
                            }
                        else
                            u = null;
                        c !== null && vi(o, s, c, u, !1),
                        l !== null && d !== null && vi(o, d, l, u, !0)
                    }
                }
                a: {
                    if (s = r ? Wi(r) : window,
                    c = s.nodeName && s.nodeName.toLowerCase(),
                    c === `select` || c === `input` && s.type === `file`)
                        var g = br;
                    else if (mr(s))
                        if (xr)
                            g = Ar;
                        else {
                            g = Or;
                            var _ = Dr
                        }
                    else
                        (c = s.nodeName) && c.toLowerCase() === `input` && (s.type === `checkbox` || s.type === `radio`) && (g = kr);
                    if (g &&= g(e, r)) {
                        hr(o, g, n, i);
                        break a
                    }
                    _ && _(e, s, r),
                    e === `focusout` && (_ = s._wrapperState) && _.controlled && s.type === `number` && Se(s, `number`, s.value)
                }
                switch (_ = r ? Wi(r) : window,
                e) {
                case `focusin`:
                    (mr(_) || _.contentEditable === `true`) && (Vr = _,
                    Hr = r,
                    Ur = null);
                    break;
                case `focusout`:
                    Ur = Hr = Vr = null;
                    break;
                case `mousedown`:
                    Wr = !0;
                    break;
                case `contextmenu`:
                case `mouseup`:
                case `dragend`:
                    Wr = !1,
                    Gr(o, n, i);
                    break;
                case `selectionchange`:
                    if (Br)
                        break;
                case `keydown`:
                case `keyup`:
                    Gr(o, n, i)
                }
                var v;
                if (nr)
                    b: {
                        switch (e) {
                        case `compositionstart`:
                            var y = `onCompositionStart`;
                            break b;
                        case `compositionend`:
                            y = `onCompositionEnd`;
                            break b;
                        case `compositionupdate`:
                            y = `onCompositionUpdate`;
                            break b
                        }
                        y = void 0
                    }
                else
                    ur ? cr(e, n) && (y = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (y = `onCompositionStart`);
                y && (ar && n.locale !== `ko` && (ur || y !== `onCompositionStart` ? y === `onCompositionEnd` && ur && (v = En()) : (Cn = i,
                wn = `value`in Cn ? Cn.value : Cn.textContent,
                ur = !0)),
                _ = gi(r, y),
                0 < _.length && (y = new Wn(y,e,null,n,i),
                o.push({
                    event: y,
                    listeners: _
                }),
                v ? y.data = v : (v = lr(n),
                v !== null && (y.data = v)))),
                (v = ir ? dr(e, n) : fr(e, n)) && (r = gi(r, `onBeforeInput`),
                0 < r.length && (i = new Wn(`onBeforeInput`,`beforeinput`,null,n,i),
                o.push({
                    event: i,
                    listeners: r
                }),
                i.data = v))
            }
            li(o, t)
        })
    }
    function hi(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function gi(e, t) {
        for (var n = t + `Capture`, r = []; e !== null; ) {
            var i = e
              , a = i.stateNode;
            i.tag === 5 && a !== null && (i = a,
            a = Qe(e, n),
            a != null && r.unshift(hi(e, a, i)),
            a = Qe(e, t),
            a != null && r.push(hi(e, a, i))),
            e = e.return
        }
        return r
    }
    function _i(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5);
        return e || null
    }
    function vi(e, t, n, r, i) {
        for (var a = t._reactName, o = []; n !== null && n !== r; ) {
            var s = n
              , c = s.alternate
              , l = s.stateNode;
            if (c !== null && c === r)
                break;
            s.tag === 5 && l !== null && (s = l,
            i ? (c = Qe(n, a),
            c != null && o.unshift(hi(n, c, s))) : i || (c = Qe(n, a),
            c != null && o.push(hi(n, c, s)))),
            n = n.return
        }
        o.length !== 0 && e.push({
            event: t,
            listeners: o
        })
    }
    var yi = /\r\n?/g
      , bi = /\u0000|\uFFFD/g;
    function xi(e) {
        return (typeof e == `string` ? e : `` + e).replace(yi, `
`).replace(bi, ``)
    }
    function Si(e, t, n) {
        if (t = xi(t),
        xi(e) !== t && n)
            throw Error(r(425))
    }
    function Ci() {}
    var wi = null
      , Ti = null;
    function Ei(e, t) {
        return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Di = typeof setTimeout == `function` ? setTimeout : void 0
      , Oi = typeof clearTimeout == `function` ? clearTimeout : void 0
      , ki = typeof Promise == `function` ? Promise : void 0
      , Ai = typeof queueMicrotask == `function` ? queueMicrotask : ki === void 0 ? Di : function(e) {
        return ki.resolve(null).then(e).catch(ji)
    }
    ;
    function ji(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Mi(e, t) {
        var n = t
          , r = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === `/$`) {
                    if (r === 0) {
                        e.removeChild(i),
                        mn(t);
                        return
                    }
                    r--
                } else
                    n !== `$` && n !== `$?` && n !== `$!` || r++;
            n = i
        } while (n);
        mn(t)
    }
    function Ni(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === `$` || t === `$!` || t === `$?`)
                    break;
                if (t === `/$`)
                    return null
            }
        }
        return e
    }
    function Pi(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === `$` || n === `$!` || n === `$?`) {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n === `/$` && t++
            }
            e = e.previousSibling
        }
        return null
    }
    var Fi = Math.random().toString(36).slice(2)
      , Ii = `__reactFiber$` + Fi
      , Li = `__reactProps$` + Fi
      , Ri = `__reactContainer$` + Fi
      , zi = `__reactEvents$` + Fi
      , Bi = `__reactListeners$` + Fi
      , Vi = `__reactHandles$` + Fi;
    function Hi(e) {
        var t = e[Ii];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[Ri] || n[Ii]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = Pi(e); e !== null; ) {
                        if (n = e[Ii])
                            return n;
                        e = Pi(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function Ui(e) {
        return e = e[Ii] || e[Ri],
        !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }
    function Wi(e) {
        if (e.tag === 5 || e.tag === 6)
            return e.stateNode;
        throw Error(r(33))
    }
    function Gi(e) {
        return e[Li] || null
    }
    var Ki = []
      , qi = -1;
    function Ji(e) {
        return {
            current: e
        }
    }
    function B(e) {
        0 > qi || (e.current = Ki[qi],
        Ki[qi] = null,
        qi--)
    }
    function V(e, t) {
        qi++,
        Ki[qi] = e.current,
        e.current = t
    }
    var Yi = {}
      , Xi = Ji(Yi)
      , Zi = Ji(!1)
      , Qi = Yi;
    function $i(e, t) {
        var n = e.type.contextTypes;
        if (!n)
            return Yi;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
            return r.__reactInternalMemoizedMaskedChildContext;
        var i = {}, a;
        for (a in n)
            i[a] = t[a];
        return r && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = t,
        e.__reactInternalMemoizedMaskedChildContext = i),
        i
    }
    function ea(e) {
        return e = e.childContextTypes,
        e != null
    }
    function ta() {
        B(Zi),
        B(Xi)
    }
    function na(e, t, n) {
        if (Xi.current !== Yi)
            throw Error(r(168));
        V(Xi, t),
        V(Zi, n)
    }
    function ra(e, t, n) {
        var i = e.stateNode;
        if (t = t.childContextTypes,
        typeof i.getChildContext != `function`)
            return n;
        for (var a in i = i.getChildContext(),
        i)
            if (!(a in t))
                throw Error(r(108, F(e) || `Unknown`, a));
        return P({}, n, i)
    }
    function ia(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Yi,
        Qi = Xi.current,
        V(Xi, e),
        V(Zi, Zi.current),
        !0
    }
    function aa(e, t, n) {
        var i = e.stateNode;
        if (!i)
            throw Error(r(169));
        n ? (e = ra(e, t, Qi),
        i.__reactInternalMemoizedMergedChildContext = e,
        B(Zi),
        B(Xi),
        V(Xi, e)) : B(Zi),
        V(Zi, n)
    }
    var oa = null
      , sa = !1
      , ca = !1;
    function la(e) {
        oa === null ? oa = [e] : oa.push(e)
    }
    function H(e) {
        sa = !0,
        la(e)
    }
    function ua() {
        if (!ca && oa !== null) {
            ca = !0;
            var e = 0
              , t = L;
            try {
                var n = oa;
                for (L = 1; e < n.length; e++) {
                    var r = n[e];
                    do
                        r = r(!0);
                    while (r !== null)
                }
                oa = null,
                sa = !1
            } catch (t) {
                throw oa !== null && (oa = oa.slice(e + 1)),
                ht(xt, ua),
                t
            } finally {
                L = t,
                ca = !1
            }
        }
        return null
    }
    var da = []
      , fa = 0
      , pa = null
      , ma = 0
      , ha = []
      , ga = 0
      , _a = null
      , va = 1
      , ya = ``;
    function ba(e, t) {
        da[fa++] = ma,
        da[fa++] = pa,
        pa = e,
        ma = t
    }
    function xa(e, t, n) {
        ha[ga++] = va,
        ha[ga++] = ya,
        ha[ga++] = _a,
        _a = e;
        var r = va;
        e = ya;
        var i = 32 - kt(r) - 1;
        r &= ~(1 << i),
        n += 1;
        var a = 32 - kt(t) + i;
        if (30 < a) {
            var o = i - i % 5;
            a = (r & (1 << o) - 1).toString(32),
            r >>= o,
            i -= o,
            va = 1 << 32 - kt(t) + i | n << i | r,
            ya = a + e
        } else
            va = 1 << a | n << i | r,
            ya = e
    }
    function Sa(e) {
        e.return !== null && (ba(e, 1),
        xa(e, 1, 0))
    }
    function Ca(e) {
        for (; e === pa; )
            pa = da[--fa],
            da[fa] = null,
            ma = da[--fa],
            da[fa] = null;
        for (; e === _a; )
            _a = ha[--ga],
            ha[ga] = null,
            ya = ha[--ga],
            ha[ga] = null,
            va = ha[--ga],
            ha[ga] = null
    }
    var wa = null
      , Ta = null
      , U = !1
      , Ea = null;
    function Da(e, t) {
        var n = Ql(5, null, null, 0);
        n.elementType = `DELETED`,
        n.stateNode = t,
        n.return = e,
        t = e.deletions,
        t === null ? (e.deletions = [n],
        e.flags |= 16) : t.push(n)
    }
    function Oa(e, t) {
        switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
            t === null ? !1 : (e.stateNode = t,
            wa = e,
            Ta = Ni(t.firstChild),
            !0);
        case 6:
            return t = e.pendingProps === `` || t.nodeType !== 3 ? null : t,
            t === null ? !1 : (e.stateNode = t,
            wa = e,
            Ta = null,
            !0);
        case 13:
            return t = t.nodeType === 8 ? t : null,
            t === null ? !1 : (n = _a === null ? null : {
                id: va,
                overflow: ya
            },
            e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            },
            n = Ql(18, null, null, 0),
            n.stateNode = t,
            n.return = e,
            e.child = n,
            wa = e,
            Ta = null,
            !0);
        default:
            return !1
        }
    }
    function ka(e) {
        return (e.mode & 1) != 0 && (e.flags & 128) == 0
    }
    function W(e) {
        if (U) {
            var t = Ta;
            if (t) {
                var n = t;
                if (!Oa(e, t)) {
                    if (ka(e))
                        throw Error(r(418));
                    t = Ni(n.nextSibling);
                    var i = wa;
                    t && Oa(e, t) ? Da(i, n) : (e.flags = e.flags & -4097 | 2,
                    U = !1,
                    wa = e)
                }
            } else {
                if (ka(e))
                    throw Error(r(418));
                e.flags = e.flags & -4097 | 2,
                U = !1,
                wa = e
            }
        }
    }
    function Aa(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
            e = e.return;
        wa = e
    }
    function ja(e) {
        if (e !== wa)
            return !1;
        if (!U)
            return Aa(e),
            U = !0,
            !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
        t = t !== `head` && t !== `body` && !Ei(e.type, e.memoizedProps)),
        t &&= Ta) {
            if (ka(e))
                throw Ma(),
                Error(r(418));
            for (; t; )
                Da(e, t),
                t = Ni(t.nextSibling)
        }
        if (Aa(e),
        e.tag === 13) {
            if (e = e.memoizedState,
            e = e === null ? null : e.dehydrated,
            !e)
                throw Error(r(317));
            a: {
                for (e = e.nextSibling,
                t = 0; e; ) {
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === `/$`) {
                            if (t === 0) {
                                Ta = Ni(e.nextSibling);
                                break a
                            }
                            t--
                        } else
                            n !== `$` && n !== `$!` && n !== `$?` || t++
                    }
                    e = e.nextSibling
                }
                Ta = null
            }
        } else
            Ta = wa ? Ni(e.stateNode.nextSibling) : null;
        return !0
    }
    function Ma() {
        for (var e = Ta; e; )
            e = Ni(e.nextSibling)
    }
    function Na() {
        Ta = wa = null,
        U = !1
    }
    function Pa(e) {
        Ea === null ? Ea = [e] : Ea.push(e)
    }
    var Fa = C.ReactCurrentBatchConfig;
    function Ia(e, t, n) {
        if (e = n.ref,
        e !== null && typeof e != `function` && typeof e != `object`) {
            if (n._owner) {
                if (n = n._owner,
                n) {
                    if (n.tag !== 1)
                        throw Error(r(309));
                    var i = n.stateNode
                }
                if (!i)
                    throw Error(r(147, e));
                var a = i
                  , o = `` + e;
                return t !== null && t.ref !== null && typeof t.ref == `function` && t.ref._stringRef === o ? t.ref : (t = function(e) {
                    var t = a.refs;
                    e === null ? delete t[o] : t[o] = e
                }
                ,
                t._stringRef = o,
                t)
            }
            if (typeof e != `string`)
                throw Error(r(284));
            if (!n._owner)
                throw Error(r(290, e))
        }
        return e
    }
    function La(e, t) {
        throw e = Object.prototype.toString.call(t),
        Error(r(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e))
    }
    function Ra(e) {
        var t = e._init;
        return t(e._payload)
    }
    function za(e) {
        function t(t, n) {
            if (e) {
                var r = t.deletions;
                r === null ? (t.deletions = [n],
                t.flags |= 16) : r.push(n)
            }
        }
        function n(n, r) {
            if (!e)
                return null;
            for (; r !== null; )
                t(n, r),
                r = r.sibling;
            return null
        }
        function i(e, t) {
            for (e = new Map; t !== null; )
                t.key === null ? e.set(t.index, t) : e.set(t.key, t),
                t = t.sibling;
            return e
        }
        function a(e, t) {
            return e = eu(e, t),
            e.index = 0,
            e.sibling = null,
            e
        }
        function o(t, n, r) {
            return t.index = r,
            e ? (r = t.alternate,
            r === null ? (t.flags |= 2,
            n) : (r = r.index,
            r < n ? (t.flags |= 2,
            n) : r)) : (t.flags |= 1048576,
            n)
        }
        function s(t) {
            return e && t.alternate === null && (t.flags |= 2),
            t
        }
        function c(e, t, n, r) {
            return t === null || t.tag !== 6 ? (t = iu(n, e.mode, r),
            t.return = e,
            t) : (t = a(t, n),
            t.return = e,
            t)
        }
        function l(e, t, n, r) {
            var i = n.type;
            return i === E ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == `object` && i && i.$$typeof === te && Ra(i) === t.type) ? (r = a(t, n.props),
            r.ref = Ia(e, t, n),
            r.return = e,
            r) : (r = tu(n.type, n.key, n.props, null, e.mode, r),
            r.ref = Ia(e, t, n),
            r.return = e,
            r)
        }
        function u(e, t, n, r) {
            return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = au(n, e.mode, r),
            t.return = e,
            t) : (t = a(t, n.children || []),
            t.return = e,
            t)
        }
        function d(e, t, n, r, i) {
            return t === null || t.tag !== 7 ? (t = nu(n, e.mode, r, i),
            t.return = e,
            t) : (t = a(t, n),
            t.return = e,
            t)
        }
        function f(e, t, n) {
            if (typeof t == `string` && t !== `` || typeof t == `number`)
                return t = iu(`` + t, e.mode, n),
                t.return = e,
                t;
            if (typeof t == `object` && t) {
                switch (t.$$typeof) {
                case w:
                    return n = tu(t.type, t.key, t.props, null, e.mode, n),
                    n.ref = Ia(e, null, t),
                    n.return = e,
                    n;
                case T:
                    return t = au(t, e.mode, n),
                    t.return = e,
                    t;
                case te:
                    var r = t._init;
                    return f(e, r(t._payload), n)
                }
                if (Ce(t) || ie(t))
                    return t = nu(t, e.mode, n, null),
                    t.return = e,
                    t;
                La(e, t)
            }
            return null
        }
        function p(e, t, n, r) {
            var i = t === null ? null : t.key;
            if (typeof n == `string` && n !== `` || typeof n == `number`)
                return i === null ? c(e, t, `` + n, r) : null;
            if (typeof n == `object` && n) {
                switch (n.$$typeof) {
                case w:
                    return n.key === i ? l(e, t, n, r) : null;
                case T:
                    return n.key === i ? u(e, t, n, r) : null;
                case te:
                    return i = n._init,
                    p(e, t, i(n._payload), r)
                }
                if (Ce(n) || ie(n))
                    return i === null ? d(e, t, n, r, null) : null;
                La(e, n)
            }
            return null
        }
        function m(e, t, n, r, i) {
            if (typeof r == `string` && r !== `` || typeof r == `number`)
                return e = e.get(n) || null,
                c(t, e, `` + r, i);
            if (typeof r == `object` && r) {
                switch (r.$$typeof) {
                case w:
                    return e = e.get(r.key === null ? n : r.key) || null,
                    l(t, e, r, i);
                case T:
                    return e = e.get(r.key === null ? n : r.key) || null,
                    u(t, e, r, i);
                case te:
                    var a = r._init;
                    return m(e, t, n, a(r._payload), i)
                }
                if (Ce(r) || ie(r))
                    return e = e.get(n) || null,
                    d(t, e, r, i, null);
                La(t, r)
            }
            return null
        }
        function h(r, a, s, c) {
            for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
                d.index > h ? (g = d,
                d = null) : g = d.sibling;
                var _ = p(r, d, s[h], c);
                if (_ === null) {
                    d === null && (d = g);
                    break
                }
                e && d && _.alternate === null && t(r, d),
                a = o(_, a, h),
                u === null ? l = _ : u.sibling = _,
                u = _,
                d = g
            }
            if (h === s.length)
                return n(r, d),
                U && ba(r, h),
                l;
            if (d === null) {
                for (; h < s.length; h++)
                    d = f(r, s[h], c),
                    d !== null && (a = o(d, a, h),
                    u === null ? l = d : u.sibling = d,
                    u = d);
                return U && ba(r, h),
                l
            }
            for (d = i(r, d); h < s.length; h++)
                g = m(d, r, h, s[h], c),
                g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key),
                a = o(g, a, h),
                u === null ? l = g : u.sibling = g,
                u = g);
            return e && d.forEach(function(e) {
                return t(r, e)
            }),
            U && ba(r, h),
            l
        }
        function g(a, s, c, l) {
            var u = ie(c);
            if (typeof u != `function`)
                throw Error(r(150));
            if (c = u.call(c),
            c == null)
                throw Error(r(151));
            for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++,
            v = c.next()) {
                h.index > g ? (_ = h,
                h = null) : _ = h.sibling;
                var y = p(a, h, v.value, l);
                if (y === null) {
                    h === null && (h = _);
                    break
                }
                e && h && y.alternate === null && t(a, h),
                s = o(y, s, g),
                d === null ? u = y : d.sibling = y,
                d = y,
                h = _
            }
            if (v.done)
                return n(a, h),
                U && ba(a, g),
                u;
            if (h === null) {
                for (; !v.done; g++,
                v = c.next())
                    v = f(a, v.value, l),
                    v !== null && (s = o(v, s, g),
                    d === null ? u = v : d.sibling = v,
                    d = v);
                return U && ba(a, g),
                u
            }
            for (h = i(a, h); !v.done; g++,
            v = c.next())
                v = m(h, a, g, v.value, l),
                v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key),
                s = o(v, s, g),
                d === null ? u = v : d.sibling = v,
                d = v);
            return e && h.forEach(function(e) {
                return t(a, e)
            }),
            U && ba(a, g),
            u
        }
        function _(e, r, i, o) {
            if (typeof i == `object` && i && i.type === E && i.key === null && (i = i.props.children),
            typeof i == `object` && i) {
                switch (i.$$typeof) {
                case w:
                    a: {
                        for (var c = i.key, l = r; l !== null; ) {
                            if (l.key === c) {
                                if (c = i.type,
                                c === E) {
                                    if (l.tag === 7) {
                                        n(e, l.sibling),
                                        r = a(l, i.props.children),
                                        r.return = e,
                                        e = r;
                                        break a
                                    }
                                } else if (l.elementType === c || typeof c == `object` && c && c.$$typeof === te && Ra(c) === l.type) {
                                    n(e, l.sibling),
                                    r = a(l, i.props),
                                    r.ref = Ia(e, l, i),
                                    r.return = e,
                                    e = r;
                                    break a
                                }
                                n(e, l);
                                break
                            } else
                                t(e, l);
                            l = l.sibling
                        }
                        i.type === E ? (r = nu(i.props.children, e.mode, o, i.key),
                        r.return = e,
                        e = r) : (o = tu(i.type, i.key, i.props, null, e.mode, o),
                        o.ref = Ia(e, r, i),
                        o.return = e,
                        e = o)
                    }
                    return s(e);
                case T:
                    a: {
                        for (l = i.key; r !== null; ) {
                            if (r.key === l)
                                if (r.tag === 4 && r.stateNode.containerInfo === i.containerInfo && r.stateNode.implementation === i.implementation) {
                                    n(e, r.sibling),
                                    r = a(r, i.children || []),
                                    r.return = e,
                                    e = r;
                                    break a
                                } else {
                                    n(e, r);
                                    break
                                }
                            else
                                t(e, r);
                            r = r.sibling
                        }
                        r = au(i, e.mode, o),
                        r.return = e,
                        e = r
                    }
                    return s(e);
                case te:
                    return l = i._init,
                    _(e, r, l(i._payload), o)
                }
                if (Ce(i))
                    return h(e, r, i, o);
                if (ie(i))
                    return g(e, r, i, o);
                La(e, i)
            }
            return typeof i == `string` && i !== `` || typeof i == `number` ? (i = `` + i,
            r !== null && r.tag === 6 ? (n(e, r.sibling),
            r = a(r, i),
            r.return = e,
            e = r) : (n(e, r),
            r = iu(i, e.mode, o),
            r.return = e,
            e = r),
            s(e)) : n(e, r)
        }
        return _
    }
    var Ba = za(!0)
      , Va = za(!1)
      , Ha = Ji(null)
      , Ua = null
      , Wa = null
      , Ga = null;
    function Ka() {
        Ga = Wa = Ua = null
    }
    function qa(e) {
        var t = Ha.current;
        B(Ha),
        e._currentValue = t
    }
    function Ja(e, t, n) {
        for (; e !== null; ) {
            var r = e.alternate;
            if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t,
            r !== null && (r.childLanes |= t)),
            e === n)
                break;
            e = e.return
        }
    }
    function Ya(e, t) {
        Ua = e,
        Ga = Wa = null,
        e = e.dependencies,
        e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Rs = !0),
        e.firstContext = null)
    }
    function Xa(e) {
        var t = e._currentValue;
        if (Ga !== e)
            if (e = {
                context: e,
                memoizedValue: t,
                next: null
            },
            Wa === null) {
                if (Ua === null)
                    throw Error(r(308));
                Wa = e,
                Ua.dependencies = {
                    lanes: 0,
                    firstContext: e
                }
            } else
                Wa = Wa.next = e;
        return t
    }
    var Za = null;
    function Qa(e) {
        Za === null ? Za = [e] : Za.push(e)
    }
    function $a(e, t, n, r) {
        var i = t.interleaved;
        return i === null ? (n.next = n,
        Qa(t)) : (n.next = i.next,
        i.next = n),
        t.interleaved = n,
        eo(e, r)
    }
    function eo(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (n !== null && (n.lanes |= t),
        n = e,
        e = e.return; e !== null; )
            e.childLanes |= t,
            n = e.alternate,
            n !== null && (n.childLanes |= t),
            n = e,
            e = e.return;
        return n.tag === 3 ? n.stateNode : null
    }
    var to = !1;
    function no(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        }
    }
    function ro(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
    }
    function io(e, t) {
        return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function ao(e, t, n) {
        var r = e.updateQueue;
        if (r === null)
            return null;
        if (r = r.shared,
        q & 2) {
            var i = r.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            r.pending = t,
            eo(e, n)
        }
        return i = r.interleaved,
        i === null ? (t.next = t,
        Qa(r)) : (t.next = i.next,
        i.next = t),
        r.interleaved = t,
        eo(e, n)
    }
    function oo(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        n & 4194240)) {
            var r = t.lanes;
            r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            Wt(e, n)
        }
    }
    function so(e, t) {
        var n = e.updateQueue
          , r = e.alternate;
        if (r !== null && (r = r.updateQueue,
        n === r)) {
            var i = null
              , a = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var o = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    a === null ? i = a = o : a = a.next = o,
                    n = n.next
                } while (n !== null);
                a === null ? i = a = t : a = a.next = t
            } else
                i = a = t;
            n = {
                baseState: r.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: a,
                shared: r.shared,
                effects: r.effects
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    function co(e, t, n, r) {
        var i = e.updateQueue;
        to = !1;
        var a = i.firstBaseUpdate
          , o = i.lastBaseUpdate
          , s = i.shared.pending;
        if (s !== null) {
            i.shared.pending = null;
            var c = s
              , l = c.next;
            c.next = null,
            o === null ? a = l : o.next = l,
            o = c;
            var u = e.alternate;
            u !== null && (u = u.updateQueue,
            s = u.lastBaseUpdate,
            s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l,
            u.lastBaseUpdate = c))
        }
        if (a !== null) {
            var d = i.baseState;
            o = 0,
            u = l = c = null,
            s = a;
            do {
                var f = s.lane
                  , p = s.eventTime;
                if ((r & f) === f) {
                    u !== null && (u = u.next = {
                        eventTime: p,
                        lane: 0,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    });
                    a: {
                        var m = e
                          , h = s;
                        switch (f = t,
                        p = n,
                        h.tag) {
                        case 1:
                            if (m = h.payload,
                            typeof m == `function`) {
                                d = m.call(p, d, f);
                                break a
                            }
                            d = m;
                            break a;
                        case 3:
                            m.flags = m.flags & -65537 | 128;
                        case 0:
                            if (m = h.payload,
                            f = typeof m == `function` ? m.call(p, d, f) : m,
                            f == null)
                                break a;
                            d = P({}, d, f);
                            break a;
                        case 2:
                            to = !0
                        }
                    }
                    s.callback !== null && s.lane !== 0 && (e.flags |= 64,
                    f = i.effects,
                    f === null ? i.effects = [s] : f.push(s))
                } else
                    p = {
                        eventTime: p,
                        lane: f,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    },
                    u === null ? (l = u = p,
                    c = d) : u = u.next = p,
                    o |= f;
                if (s = s.next,
                s === null) {
                    if (s = i.shared.pending,
                    s === null)
                        break;
                    f = s,
                    s = f.next,
                    f.next = null,
                    i.lastBaseUpdate = f,
                    i.shared.pending = null
                }
            } while (1);
            if (u === null && (c = d),
            i.baseState = c,
            i.firstBaseUpdate = l,
            i.lastBaseUpdate = u,
            t = i.shared.interleaved,
            t !== null) {
                i = t;
                do
                    o |= i.lane,
                    i = i.next;
                while (i !== t)
            } else
                a === null && (i.shared.lanes = 0);
            el |= o,
            e.lanes = o,
            e.memoizedState = d
        }
    }
    function lo(e, t, n) {
        if (e = t.effects,
        t.effects = null,
        e !== null)
            for (t = 0; t < e.length; t++) {
                var i = e[t]
                  , a = i.callback;
                if (a !== null) {
                    if (i.callback = null,
                    i = n,
                    typeof a != `function`)
                        throw Error(r(191, a));
                    a.call(i)
                }
            }
    }
    var uo = {}
      , fo = Ji(uo)
      , po = Ji(uo)
      , mo = Ji(uo);
    function ho(e) {
        if (e === uo)
            throw Error(r(174));
        return e
    }
    function go(e, t) {
        switch (V(mo, t),
        V(po, e),
        V(fo, uo),
        e = t.nodeType,
        e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : Ae(null, ``);
            break;
        default:
            e = e === 8 ? t.parentNode : t,
            t = e.namespaceURI || null,
            e = e.tagName,
            t = Ae(t, e)
        }
        B(fo),
        V(fo, t)
    }
    function _o() {
        B(fo),
        B(po),
        B(mo)
    }
    function vo(e) {
        ho(mo.current);
        var t = ho(fo.current)
          , n = Ae(t, e.type);
        t !== n && (V(po, e),
        V(fo, n))
    }
    function yo(e) {
        po.current === e && (B(fo),
        B(po))
    }
    var G = Ji(0);
    function bo(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || n.data === `$?` || n.data === `$!`))
                    return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if (t.flags & 128)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var xo = [];
    function So() {
        for (var e = 0; e < xo.length; e++)
            xo[e]._workInProgressVersionPrimary = null;
        xo.length = 0
    }
    var Co = C.ReactCurrentDispatcher
      , wo = C.ReactCurrentBatchConfig
      , To = 0
      , Eo = null
      , Do = null
      , Oo = null
      , ko = !1
      , Ao = !1
      , jo = 0
      , Mo = 0;
    function No() {
        throw Error(r(321))
    }
    function Po(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!Mr(e[n], t[n]))
                return !1;
        return !0
    }
    function Fo(e, t, n, i, a, o) {
        if (To = o,
        Eo = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        Co.current = e === null || e.memoizedState === null ? vs : ys,
        e = n(i, a),
        Ao) {
            o = 0;
            do {
                if (Ao = !1,
                jo = 0,
                25 <= o)
                    throw Error(r(301));
                o += 1,
                Oo = Do = null,
                t.updateQueue = null,
                Co.current = bs,
                e = n(i, a)
            } while (Ao)
        }
        if (Co.current = _s,
        t = Do !== null && Do.next !== null,
        To = 0,
        Oo = Do = Eo = null,
        ko = !1,
        t)
            throw Error(r(300));
        return e
    }
    function Io() {
        var e = jo !== 0;
        return jo = 0,
        e
    }
    function Lo() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Oo === null ? Eo.memoizedState = Oo = e : Oo = Oo.next = e,
        Oo
    }
    function Ro() {
        if (Do === null) {
            var e = Eo.alternate;
            e = e === null ? null : e.memoizedState
        } else
            e = Do.next;
        var t = Oo === null ? Eo.memoizedState : Oo.next;
        if (t !== null)
            Oo = t,
            Do = e;
        else {
            if (e === null)
                throw Error(r(310));
            Do = e,
            e = {
                memoizedState: Do.memoizedState,
                baseState: Do.baseState,
                baseQueue: Do.baseQueue,
                queue: Do.queue,
                next: null
            },
            Oo === null ? Eo.memoizedState = Oo = e : Oo = Oo.next = e
        }
        return Oo
    }
    function zo(e, t) {
        return typeof t == `function` ? t(e) : t
    }
    function Bo(e) {
        var t = Ro()
          , n = t.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = e;
        var i = Do
          , a = i.baseQueue
          , o = n.pending;
        if (o !== null) {
            if (a !== null) {
                var s = a.next;
                a.next = o.next,
                o.next = s
            }
            i.baseQueue = a = o,
            n.pending = null
        }
        if (a !== null) {
            o = a.next,
            i = i.baseState;
            var c = s = null
              , l = null
              , u = o;
            do {
                var d = u.lane;
                if ((To & d) === d)
                    l !== null && (l = l.next = {
                        lane: 0,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    }),
                    i = u.hasEagerState ? u.eagerState : e(i, u.action);
                else {
                    var f = {
                        lane: d,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    };
                    l === null ? (c = l = f,
                    s = i) : l = l.next = f,
                    Eo.lanes |= d,
                    el |= d
                }
                u = u.next
            } while (u !== null && u !== o);
            l === null ? s = i : l.next = c,
            Mr(i, t.memoizedState) || (Rs = !0),
            t.memoizedState = i,
            t.baseState = s,
            t.baseQueue = l,
            n.lastRenderedState = i
        }
        if (e = n.interleaved,
        e !== null) {
            a = e;
            do
                o = a.lane,
                Eo.lanes |= o,
                el |= o,
                a = a.next;
            while (a !== e)
        } else
            a === null && (n.lanes = 0);
        return [t.memoizedState, n.dispatch]
    }
    function Vo(e) {
        var t = Ro()
          , n = t.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = e;
        var i = n.dispatch
          , a = n.pending
          , o = t.memoizedState;
        if (a !== null) {
            n.pending = null;
            var s = a = a.next;
            do
                o = e(o, s.action),
                s = s.next;
            while (s !== a);
            Mr(o, t.memoizedState) || (Rs = !0),
            t.memoizedState = o,
            t.baseQueue === null && (t.baseState = o),
            n.lastRenderedState = o
        }
        return [o, i]
    }
    function Ho() {}
    function Uo(e, t) {
        var n = Eo
          , i = Ro()
          , a = t()
          , o = !Mr(i.memoizedState, a);
        if (o && (i.memoizedState = a,
        Rs = !0),
        i = i.queue,
        ts(Ko.bind(null, n, i, e), [e]),
        i.getSnapshot !== t || o || Oo !== null && Oo.memoizedState.tag & 1) {
            if (n.flags |= 2048,
            Xo(9, Go.bind(null, n, i, a, t), void 0, null),
            qc === null)
                throw Error(r(349));
            To & 30 || Wo(n, t, a)
        }
        return a
    }
    function Wo(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = Eo.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        Eo.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function Go(e, t, n, r) {
        t.value = n,
        t.getSnapshot = r,
        qo(t) && Jo(e)
    }
    function Ko(e, t, n) {
        return n(function() {
            qo(t) && Jo(e)
        })
    }
    function qo(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !Mr(e, n)
        } catch {
            return !0
        }
    }
    function Jo(e) {
        var t = eo(e, 1);
        t !== null && bl(t, e, 1, -1)
    }
    function Yo(e) {
        var t = Lo();
        return typeof e == `function` && (e = e()),
        t.memoizedState = t.baseState = e,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: zo,
            lastRenderedState: e
        },
        t.queue = e,
        e = e.dispatch = ps.bind(null, Eo, e),
        [t.memoizedState, e]
    }
    function Xo(e, t, n, r) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: r,
            next: null
        },
        t = Eo.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        Eo.updateQueue = t,
        t.lastEffect = e.next = e) : (n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (r = n.next,
        n.next = e,
        e.next = r,
        t.lastEffect = e)),
        e
    }
    function Zo() {
        return Ro().memoizedState
    }
    function Qo(e, t, n, r) {
        var i = Lo();
        Eo.flags |= e,
        i.memoizedState = Xo(1 | t, n, void 0, r === void 0 ? null : r)
    }
    function $o(e, t, n, r) {
        var i = Ro();
        r = r === void 0 ? null : r;
        var a = void 0;
        if (Do !== null) {
            var o = Do.memoizedState;
            if (a = o.destroy,
            r !== null && Po(r, o.deps)) {
                i.memoizedState = Xo(t, n, a, r);
                return
            }
        }
        Eo.flags |= e,
        i.memoizedState = Xo(1 | t, n, a, r)
    }
    function es(e, t) {
        return Qo(8390656, 8, e, t)
    }
    function ts(e, t) {
        return $o(2048, 8, e, t)
    }
    function ns(e, t) {
        return $o(4, 2, e, t)
    }
    function rs(e, t) {
        return $o(4, 4, e, t)
    }
    function is(e, t) {
        if (typeof t == `function`)
            return e = e(),
            t(e),
            function() {
                t(null)
            }
            ;
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function as(e, t, n) {
        return n = n == null ? null : n.concat([e]),
        $o(4, 4, is.bind(null, t, e), n)
    }
    function os() {}
    function ss(e, t) {
        var n = Ro();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Po(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
        e)
    }
    function cs(e, t) {
        var n = Ro();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Po(t, r[1]) ? r[0] : (e = e(),
        n.memoizedState = [e, t],
        e)
    }
    function ls(e, t, n) {
        return To & 21 ? (Mr(n, t) || (n = Bt(),
        Eo.lanes |= n,
        el |= n,
        e.baseState = !0),
        t) : (e.baseState && (e.baseState = !1,
        Rs = !0),
        e.memoizedState = n)
    }
    function us(e, t) {
        var n = L;
        L = n !== 0 && 4 > n ? n : 4,
        e(!0);
        var r = wo.transition;
        wo.transition = {};
        try {
            e(!1),
            t()
        } finally {
            L = n,
            wo.transition = r
        }
    }
    function ds() {
        return Ro().memoizedState
    }
    function fs(e, t, n) {
        var r = yl(e);
        if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        ms(e))
            hs(t, n);
        else if (n = $a(e, t, n, r),
        n !== null) {
            var i = vl();
            bl(n, e, r, i),
            gs(n, t, r)
        }
    }
    function ps(e, t, n) {
        var r = yl(e)
          , i = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (ms(e))
            hs(t, i);
        else {
            var a = e.alternate;
            if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer,
            a !== null))
                try {
                    var o = t.lastRenderedState
                      , s = a(o, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = s,
                    Mr(s, o)) {
                        var c = t.interleaved;
                        c === null ? (i.next = i,
                        Qa(t)) : (i.next = c.next,
                        c.next = i),
                        t.interleaved = i;
                        return
                    }
                } catch {}
            n = $a(e, t, i, r),
            n !== null && (i = vl(),
            bl(n, e, r, i),
            gs(n, t, r))
        }
    }
    function ms(e) {
        var t = e.alternate;
        return e === Eo || t !== null && t === Eo
    }
    function hs(e, t) {
        Ao = ko = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function gs(e, t, n) {
        if (n & 4194240) {
            var r = t.lanes;
            r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            Wt(e, n)
        }
    }
    var _s = {
        readContext: Xa,
        useCallback: No,
        useContext: No,
        useEffect: No,
        useImperativeHandle: No,
        useInsertionEffect: No,
        useLayoutEffect: No,
        useMemo: No,
        useReducer: No,
        useRef: No,
        useState: No,
        useDebugValue: No,
        useDeferredValue: No,
        useTransition: No,
        useMutableSource: No,
        useSyncExternalStore: No,
        useId: No,
        unstable_isNewReconciler: !1
    }
      , vs = {
        readContext: Xa,
        useCallback: function(e, t) {
            return Lo().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: Xa,
        useEffect: es,
        useImperativeHandle: function(e, t, n) {
            return n = n == null ? null : n.concat([e]),
            Qo(4194308, 4, is.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Qo(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Qo(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = Lo();
            return t = t === void 0 ? null : t,
            e = e(),
            n.memoizedState = [e, t],
            e
        },
        useReducer: function(e, t, n) {
            var r = Lo();
            return t = n === void 0 ? t : n(t),
            r.memoizedState = r.baseState = t,
            e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            },
            r.queue = e,
            e = e.dispatch = fs.bind(null, Eo, e),
            [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = Lo();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: Yo,
        useDebugValue: os,
        useDeferredValue: function(e) {
            return Lo().memoizedState = e
        },
        useTransition: function() {
            var e = Yo(!1)
              , t = e[0];
            return e = us.bind(null, e[1]),
            Lo().memoizedState = e,
            [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var i = Eo
              , a = Lo();
            if (U) {
                if (n === void 0)
                    throw Error(r(407));
                n = n()
            } else {
                if (n = t(),
                qc === null)
                    throw Error(r(349));
                To & 30 || Wo(i, t, n)
            }
            a.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: t
            };
            return a.queue = o,
            es(Ko.bind(null, i, o, e), [e]),
            i.flags |= 2048,
            Xo(9, Go.bind(null, i, o, n, t), void 0, null),
            n
        },
        useId: function() {
            var e = Lo()
              , t = qc.identifierPrefix;
            if (U) {
                var n = ya
                  , r = va;
                n = (r & ~(1 << 32 - kt(r) - 1)).toString(32) + n,
                t = `:` + t + `R` + n,
                n = jo++,
                0 < n && (t += `H` + n.toString(32)),
                t += `:`
            } else
                n = Mo++,
                t = `:` + t + `r` + n.toString(32) + `:`;
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    }
      , ys = {
        readContext: Xa,
        useCallback: ss,
        useContext: Xa,
        useEffect: ts,
        useImperativeHandle: as,
        useInsertionEffect: ns,
        useLayoutEffect: rs,
        useMemo: cs,
        useReducer: Bo,
        useRef: Zo,
        useState: function() {
            return Bo(zo)
        },
        useDebugValue: os,
        useDeferredValue: function(e) {
            return ls(Ro(), Do.memoizedState, e)
        },
        useTransition: function() {
            return [Bo(zo)[0], Ro().memoizedState]
        },
        useMutableSource: Ho,
        useSyncExternalStore: Uo,
        useId: ds,
        unstable_isNewReconciler: !1
    }
      , bs = {
        readContext: Xa,
        useCallback: ss,
        useContext: Xa,
        useEffect: ts,
        useImperativeHandle: as,
        useInsertionEffect: ns,
        useLayoutEffect: rs,
        useMemo: cs,
        useReducer: Vo,
        useRef: Zo,
        useState: function() {
            return Vo(zo)
        },
        useDebugValue: os,
        useDeferredValue: function(e) {
            var t = Ro();
            return Do === null ? t.memoizedState = e : ls(t, Do.memoizedState, e)
        },
        useTransition: function() {
            return [Vo(zo)[0], Ro().memoizedState]
        },
        useMutableSource: Ho,
        useSyncExternalStore: Uo,
        useId: ds,
        unstable_isNewReconciler: !1
    };
    function xs(e, t) {
        if (e && e.defaultProps) {
            for (var n in t = P({}, t),
            e = e.defaultProps,
            e)
                t[n] === void 0 && (t[n] = e[n]);
            return t
        }
        return t
    }
    function Ss(e, t, n, r) {
        t = e.memoizedState,
        n = n(r, t),
        n = n == null ? t : P({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var Cs = {
        isMounted: function(e) {
            return (e = e._reactInternals) ? lt(e) === e : !1
        },
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var r = vl()
              , i = yl(e)
              , a = io(r, i);
            a.payload = t,
            n != null && (a.callback = n),
            t = ao(e, a, i),
            t !== null && (bl(t, e, i, r),
            oo(t, e, i))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var r = vl()
              , i = yl(e)
              , a = io(r, i);
            a.tag = 1,
            a.payload = t,
            n != null && (a.callback = n),
            t = ao(e, a, i),
            t !== null && (bl(t, e, i, r),
            oo(t, e, i))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = vl()
              , r = yl(e)
              , i = io(n, r);
            i.tag = 2,
            t != null && (i.callback = t),
            t = ao(e, i, r),
            t !== null && (bl(t, e, r, n),
            oo(t, e, r))
        }
    };
    function ws(e, t, n, r, i, a, o) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Nr(n, r) || !Nr(i, a) : !0
    }
    function Ts(e, t, n) {
        var r = !1
          , i = Yi
          , a = t.contextType;
        return typeof a == `object` && a ? a = Xa(a) : (i = ea(t) ? Qi : Xi.current,
        r = t.contextTypes,
        a = (r = r != null) ? $i(e, i) : Yi),
        t = new t(n,a),
        e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
        t.updater = Cs,
        e.stateNode = t,
        t._reactInternals = e,
        r && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = i,
        e.__reactInternalMemoizedMaskedChildContext = a),
        t
    }
    function Es(e, t, n, r) {
        e = t.state,
        typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Cs.enqueueReplaceState(t, t.state, null)
    }
    function Ds(e, t, n, r) {
        var i = e.stateNode;
        i.props = n,
        i.state = e.memoizedState,
        i.refs = {},
        no(e);
        var a = t.contextType;
        typeof a == `object` && a ? i.context = Xa(a) : (a = ea(t) ? Qi : Xi.current,
        i.context = $i(e, a)),
        i.state = e.memoizedState,
        a = t.getDerivedStateFromProps,
        typeof a == `function` && (Ss(e, t, a, n),
        i.state = e.memoizedState),
        typeof t.getDerivedStateFromProps == `function` || typeof i.getSnapshotBeforeUpdate == `function` || typeof i.UNSAFE_componentWillMount != `function` && typeof i.componentWillMount != `function` || (t = i.state,
        typeof i.componentWillMount == `function` && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == `function` && i.UNSAFE_componentWillMount(),
        t !== i.state && Cs.enqueueReplaceState(i, i.state, null),
        co(e, n, i, r),
        i.state = e.memoizedState),
        typeof i.componentDidMount == `function` && (e.flags |= 4194308)
    }
    function Os(e, t) {
        try {
            var n = ``
              , r = t;
            do
                n += le(r),
                r = r.return;
            while (r);
            var i = n
        } catch (e) {
            i = `
Error generating stack: ` + e.message + `
` + e.stack
        }
        return {
            value: e,
            source: t,
            stack: i,
            digest: null
        }
    }
    function ks(e, t, n) {
        return {
            value: e,
            source: null,
            stack: n ?? null,
            digest: t ?? null
        }
    }
    function As(e, t) {
        try {
            console.error(t.value)
        } catch (e) {
            setTimeout(function() {
                throw e
            })
        }
    }
    var js = typeof WeakMap == `function` ? WeakMap : Map;
    function Ms(e, t, n) {
        n = io(-1, n),
        n.tag = 3,
        n.payload = {
            element: null
        };
        var r = t.value;
        return n.callback = function() {
            cl || (cl = !0,
            ll = r),
            As(e, t)
        }
        ,
        n
    }
    function Ns(e, t, n) {
        n = io(-1, n),
        n.tag = 3;
        var r = e.type.getDerivedStateFromError;
        if (typeof r == `function`) {
            var i = t.value;
            n.payload = function() {
                return r(i)
            }
            ,
            n.callback = function() {
                As(e, t)
            }
        }
        var a = e.stateNode;
        return a !== null && typeof a.componentDidCatch == `function` && (n.callback = function() {
            As(e, t),
            typeof r != `function` && (ul === null ? ul = new Set([this]) : ul.add(this));
            var n = t.stack;
            this.componentDidCatch(t.value, {
                componentStack: n === null ? `` : n
            })
        }
        ),
        n
    }
    function Ps(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
            r = e.pingCache = new js;
            var i = new Set;
            r.set(t, i)
        } else
            i = r.get(t),
            i === void 0 && (i = new Set,
            r.set(t, i));
        i.has(n) || (i.add(n),
        e = Gl.bind(null, e, t, n),
        t.then(e, e))
    }
    function Fs(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState,
            t = t === null ? !0 : t.dehydrated !== null),
            t)
                return e;
            e = e.return
        } while (e !== null);
        return null
    }
    function Is(e, t, n, r, i) {
        return e.mode & 1 ? (e.flags |= 65536,
        e.lanes = i,
        e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
        n.flags |= 131072,
        n.flags &= -52805,
        n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = io(-1, 1),
        t.tag = 2,
        ao(n, t, 1))),
        n.lanes |= 1),
        e)
    }
    var Ls = C.ReactCurrentOwner
      , Rs = !1;
    function zs(e, t, n, r) {
        t.child = e === null ? Va(t, null, n, r) : Ba(t, e.child, n, r)
    }
    function Bs(e, t, n, r, i) {
        n = n.render;
        var a = t.ref;
        return Ya(t, i),
        r = Fo(e, t, n, r, a, i),
        n = Io(),
        e !== null && !Rs ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~i,
        oc(e, t, i)) : (U && n && Sa(t),
        t.flags |= 1,
        zs(e, t, r, i),
        t.child)
    }
    function Vs(e, t, n, r, i) {
        if (e === null) {
            var a = n.type;
            return typeof a == `function` && !J(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
            t.type = a,
            Hs(e, t, a, r, i)) : (e = tu(n.type, null, r, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (a = e.child,
        (e.lanes & i) === 0) {
            var o = a.memoizedProps;
            if (n = n.compare,
            n = n === null ? Nr : n,
            n(o, r) && e.ref === t.ref)
                return oc(e, t, i)
        }
        return t.flags |= 1,
        e = eu(a, r),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function Hs(e, t, n, r, i) {
        if (e !== null) {
            var a = e.memoizedProps;
            if (Nr(a, r) && e.ref === t.ref)
                if (Rs = !1,
                t.pendingProps = r = a,
                (e.lanes & i) !== 0)
                    e.flags & 131072 && (Rs = !0);
                else
                    return t.lanes = e.lanes,
                    oc(e, t, i)
        }
        return Gs(e, t, n, r, i)
    }
    function Us(e, t, n) {
        var r = t.pendingProps
          , i = r.children
          , a = e === null ? null : e.memoizedState;
        if (r.mode === `hidden`)
            if (!(t.mode & 1))
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                V(Zc, Xc),
                Xc |= n;
            else {
                if (!(n & 1073741824))
                    return e = a === null ? n : a.baseLanes | n,
                    t.lanes = t.childLanes = 1073741824,
                    t.memoizedState = {
                        baseLanes: e,
                        cachePool: null,
                        transitions: null
                    },
                    t.updateQueue = null,
                    V(Zc, Xc),
                    Xc |= e,
                    null;
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                r = a === null ? n : a.baseLanes,
                V(Zc, Xc),
                Xc |= r
            }
        else
            a === null ? r = n : (r = a.baseLanes | n,
            t.memoizedState = null),
            V(Zc, Xc),
            Xc |= r;
        return zs(e, t, i, n),
        t.child
    }
    function Ws(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
        t.flags |= 2097152)
    }
    function Gs(e, t, n, r, i) {
        var a = ea(n) ? Qi : Xi.current;
        return a = $i(t, a),
        Ya(t, i),
        n = Fo(e, t, n, r, a, i),
        r = Io(),
        e !== null && !Rs ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~i,
        oc(e, t, i)) : (U && r && Sa(t),
        t.flags |= 1,
        zs(e, t, n, i),
        t.child)
    }
    function Ks(e, t, n, r, i) {
        if (ea(n)) {
            var a = !0;
            ia(t)
        } else
            a = !1;
        if (Ya(t, i),
        t.stateNode === null)
            ac(e, t),
            Ts(t, n, r),
            Ds(t, n, r, i),
            r = !0;
        else if (e === null) {
            var o = t.stateNode
              , s = t.memoizedProps;
            o.props = s;
            var c = o.context
              , l = n.contextType;
            typeof l == `object` && l ? l = Xa(l) : (l = ea(n) ? Qi : Xi.current,
            l = $i(t, l));
            var u = n.getDerivedStateFromProps
              , d = typeof u == `function` || typeof o.getSnapshotBeforeUpdate == `function`;
            d || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== r || c !== l) && Es(t, o, r, l),
            to = !1;
            var f = t.memoizedState;
            o.state = f,
            co(t, r, o, i),
            c = t.memoizedState,
            s !== r || f !== c || Zi.current || to ? (typeof u == `function` && (Ss(t, n, u, r),
            c = t.memoizedState),
            (s = to || ws(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != `function` && typeof o.componentWillMount != `function` || (typeof o.componentWillMount == `function` && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == `function` && o.UNSAFE_componentWillMount()),
            typeof o.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308),
            t.memoizedProps = r,
            t.memoizedState = c),
            o.props = r,
            o.state = c,
            o.context = l,
            r = s) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308),
            r = !1)
        } else {
            o = t.stateNode,
            ro(e, t),
            s = t.memoizedProps,
            l = t.type === t.elementType ? s : xs(t.type, s),
            o.props = l,
            d = t.pendingProps,
            f = o.context,
            c = n.contextType,
            typeof c == `object` && c ? c = Xa(c) : (c = ea(n) ? Qi : Xi.current,
            c = $i(t, c));
            var p = n.getDerivedStateFromProps;
            (u = typeof p == `function` || typeof o.getSnapshotBeforeUpdate == `function`) || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== d || f !== c) && Es(t, o, r, c),
            to = !1,
            f = t.memoizedState,
            o.state = f,
            co(t, r, o, i);
            var m = t.memoizedState;
            s !== d || f !== m || Zi.current || to ? (typeof p == `function` && (Ss(t, n, p, r),
            m = t.memoizedState),
            (l = to || ws(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != `function` && typeof o.componentWillUpdate != `function` || (typeof o.componentWillUpdate == `function` && o.componentWillUpdate(r, m, c),
            typeof o.UNSAFE_componentWillUpdate == `function` && o.UNSAFE_componentWillUpdate(r, m, c)),
            typeof o.componentDidUpdate == `function` && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = r,
            t.memoizedState = m),
            o.props = r,
            o.state = m,
            o.context = c,
            r = l) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
            r = !1)
        }
        return qs(e, t, n, r, a, i)
    }
    function qs(e, t, n, r, i, a) {
        Ws(e, t);
        var o = (t.flags & 128) != 0;
        if (!r && !o)
            return i && aa(t, n, !1),
            oc(e, t, a);
        r = t.stateNode,
        Ls.current = t;
        var s = o && typeof n.getDerivedStateFromError != `function` ? null : r.render();
        return t.flags |= 1,
        e !== null && o ? (t.child = Ba(t, e.child, null, a),
        t.child = Ba(t, null, s, a)) : zs(e, t, s, a),
        t.memoizedState = r.state,
        i && aa(t, n, !0),
        t.child
    }
    function Js(e) {
        var t = e.stateNode;
        t.pendingContext ? na(e, t.pendingContext, t.pendingContext !== t.context) : t.context && na(e, t.context, !1),
        go(e, t.containerInfo)
    }
    function Ys(e, t, n, r, i) {
        return Na(),
        Pa(i),
        t.flags |= 256,
        zs(e, t, n, r),
        t.child
    }
    var Xs = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };
    function Zs(e) {
        return {
            baseLanes: e,
            cachePool: null,
            transitions: null
        }
    }
    function Qs(e, t, n) {
        var r = t.pendingProps, i = G.current, a = !1, o = (t.flags & 128) != 0, s;
        if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (i & 2) != 0),
        s ? (a = !0,
        t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
        V(G, i & 1),
        e === null)
            return W(t),
            e = t.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null) ? (t.mode & 1 ? e.data === `$!` ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
            null) : (o = r.children,
            e = r.fallback,
            a ? (r = t.mode,
            a = t.child,
            o = {
                mode: `hidden`,
                children: o
            },
            !(r & 1) && a !== null ? (a.childLanes = 0,
            a.pendingProps = o) : a = ru(o, r, 0, null),
            e = nu(e, r, n, null),
            a.return = t,
            e.return = t,
            a.sibling = e,
            t.child = a,
            t.child.memoizedState = Zs(n),
            t.memoizedState = Xs,
            e) : $s(t, o));
        if (i = e.memoizedState,
        i !== null && (s = i.dehydrated,
        s !== null))
            return tc(e, t, o, r, s, i, n);
        if (a) {
            a = r.fallback,
            o = t.mode,
            i = e.child,
            s = i.sibling;
            var c = {
                mode: `hidden`,
                children: r.children
            };
            return !(o & 1) && t.child !== i ? (r = t.child,
            r.childLanes = 0,
            r.pendingProps = c,
            t.deletions = null) : (r = eu(i, c),
            r.subtreeFlags = i.subtreeFlags & 14680064),
            s === null ? (a = nu(a, o, n, null),
            a.flags |= 2) : a = eu(s, a),
            a.return = t,
            r.return = t,
            r.sibling = a,
            t.child = r,
            r = a,
            a = t.child,
            o = e.child.memoizedState,
            o = o === null ? Zs(n) : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions
            },
            a.memoizedState = o,
            a.childLanes = e.childLanes & ~n,
            t.memoizedState = Xs,
            r
        }
        return a = e.child,
        e = a.sibling,
        r = eu(a, {
            mode: `visible`,
            children: r.children
        }),
        !(t.mode & 1) && (r.lanes = n),
        r.return = t,
        r.sibling = null,
        e !== null && (n = t.deletions,
        n === null ? (t.deletions = [e],
        t.flags |= 16) : n.push(e)),
        t.child = r,
        t.memoizedState = null,
        r
    }
    function $s(e, t) {
        return t = ru({
            mode: `visible`,
            children: t
        }, e.mode, 0, null),
        t.return = e,
        e.child = t
    }
    function ec(e, t, n, r) {
        return r !== null && Pa(r),
        Ba(t, e.child, null, n),
        e = $s(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function tc(e, t, n, i, a, o, s) {
        if (n)
            return t.flags & 256 ? (t.flags &= -257,
            i = ks(Error(r(422))),
            ec(e, t, s, i)) : t.memoizedState === null ? (o = i.fallback,
            a = t.mode,
            i = ru({
                mode: `visible`,
                children: i.children
            }, a, 0, null),
            o = nu(o, a, s, null),
            o.flags |= 2,
            i.return = t,
            o.return = t,
            i.sibling = o,
            t.child = i,
            t.mode & 1 && Ba(t, e.child, null, s),
            t.child.memoizedState = Zs(s),
            t.memoizedState = Xs,
            o) : (t.child = e.child,
            t.flags |= 128,
            null);
        if (!(t.mode & 1))
            return ec(e, t, s, null);
        if (a.data === `$!`) {
            if (i = a.nextSibling && a.nextSibling.dataset,
            i)
                var c = i.dgst;
            return i = c,
            o = Error(r(419)),
            i = ks(o, i, void 0),
            ec(e, t, s, i)
        }
        if (c = (s & e.childLanes) !== 0,
        Rs || c) {
            if (i = qc,
            i !== null) {
                switch (s & -s) {
                case 4:
                    a = 2;
                    break;
                case 16:
                    a = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    a = 32;
                    break;
                case 536870912:
                    a = 268435456;
                    break;
                default:
                    a = 0
                }
                a = (a & (i.suspendedLanes | s)) === 0 ? a : 0,
                a !== 0 && a !== o.retryLane && (o.retryLane = a,
                eo(e, a),
                bl(i, e, a, -1))
            }
            return Pl(),
            i = ks(Error(r(421))),
            ec(e, t, s, i)
        }
        return a.data === `$?` ? (t.flags |= 128,
        t.child = e.child,
        t = ql.bind(null, e),
        a._reactRetry = t,
        null) : (e = o.treeContext,
        Ta = Ni(a.nextSibling),
        wa = t,
        U = !0,
        Ea = null,
        e !== null && (ha[ga++] = va,
        ha[ga++] = ya,
        ha[ga++] = _a,
        va = e.id,
        ya = e.overflow,
        _a = t),
        t = $s(t, i.children),
        t.flags |= 4096,
        t)
    }
    function nc(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        r !== null && (r.lanes |= t),
        Ja(e.return, t, n)
    }
    function rc(e, t, n, r, i) {
        var a = e.memoizedState;
        a === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i
        } : (a.isBackwards = t,
        a.rendering = null,
        a.renderingStartTime = 0,
        a.last = r,
        a.tail = n,
        a.tailMode = i)
    }
    function ic(e, t, n) {
        var r = t.pendingProps
          , i = r.revealOrder
          , a = r.tail;
        if (zs(e, t, r.children, n),
        r = G.current,
        r & 2)
            r = r & 1 | 2,
            t.flags |= 128;
        else {
            if (e !== null && e.flags & 128)
                a: for (e = t.child; e !== null; ) {
                    if (e.tag === 13)
                        e.memoizedState !== null && nc(e, n, t);
                    else if (e.tag === 19)
                        nc(e, n, t);
                    else if (e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break a;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break a;
                        e = e.return
                    }
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            r &= 1
        }
        if (V(G, r),
        !(t.mode & 1))
            t.memoizedState = null;
        else
            switch (i) {
            case `forwards`:
                for (n = t.child,
                i = null; n !== null; )
                    e = n.alternate,
                    e !== null && bo(e) === null && (i = n),
                    n = n.sibling;
                n = i,
                n === null ? (i = t.child,
                t.child = null) : (i = n.sibling,
                n.sibling = null),
                rc(t, !1, i, n, a);
                break;
            case `backwards`:
                for (n = null,
                i = t.child,
                t.child = null; i !== null; ) {
                    if (e = i.alternate,
                    e !== null && bo(e) === null) {
                        t.child = i;
                        break
                    }
                    e = i.sibling,
                    i.sibling = n,
                    n = i,
                    i = e
                }
                rc(t, !0, n, null, a);
                break;
            case `together`:
                rc(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
            }
        return t.child
    }
    function ac(e, t) {
        !(t.mode & 1) && e !== null && (e.alternate = null,
        t.alternate = null,
        t.flags |= 2)
    }
    function oc(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        el |= t.lanes,
        (n & t.childLanes) === 0)
            return null;
        if (e !== null && t.child !== e.child)
            throw Error(r(153));
        if (t.child !== null) {
            for (e = t.child,
            n = eu(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = eu(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function sc(e, t, n) {
        switch (t.tag) {
        case 3:
            Js(t),
            Na();
            break;
        case 5:
            vo(t);
            break;
        case 1:
            ea(t.type) && ia(t);
            break;
        case 4:
            go(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context
              , i = t.memoizedProps.value;
            V(Ha, r._currentValue),
            r._currentValue = i;
            break;
        case 13:
            if (r = t.memoizedState,
            r !== null)
                return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (V(G, G.current & 1),
                e = oc(e, t, n),
                e === null ? null : e.sibling) : Qs(e, t, n) : (V(G, G.current & 1),
                t.flags |= 128,
                null);
            V(G, G.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0,
            e.flags & 128) {
                if (r)
                    return ic(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            V(G, G.current),
            r)
                break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0,
            Us(e, t, n)
        }
        return oc(e, t, n)
    }
    var cc = function(e, t) {
        for (var n = t.child; n !== null; ) {
            if (n.tag === 5 || n.tag === 6)
                e.appendChild(n.stateNode);
            else if (n.tag !== 4 && n.child !== null) {
                n.child.return = n,
                n = n.child;
                continue
            }
            if (n === t)
                break;
            for (; n.sibling === null; ) {
                if (n.return === null || n.return === t)
                    return;
                n = n.return
            }
            n.sibling.return = n.return,
            n = n.sibling
        }
    }
      , lc = function(e, t, n, r) {
        var i = e.memoizedProps;
        if (i !== r) {
            e = t.stateNode,
            ho(fo.current);
            var o = null;
            switch (n) {
            case `input`:
                i = _e(e, i),
                r = _e(e, r),
                o = [];
                break;
            case `select`:
                i = P({}, i, {
                    value: void 0
                }),
                r = P({}, r, {
                    value: void 0
                }),
                o = [];
                break;
            case `textarea`:
                i = Te(e, i),
                r = Te(e, r),
                o = [];
                break;
            default:
                typeof i.onClick != `function` && typeof r.onClick == `function` && (e.onclick = Ci)
            }
            I(n, r);
            var s;
            for (u in n = null,
            i)
                if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                    if (u === `style`) {
                        var c = i[u];
                        for (s in c)
                            c.hasOwnProperty(s) && (n ||= {},
                            n[s] = ``)
                    } else
                        u !== `dangerouslySetInnerHTML` && u !== `children` && u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && u !== `autoFocus` && (a.hasOwnProperty(u) ? o ||= [] : (o ||= []).push(u, null));
            for (u in r) {
                var l = r[u];
                if (c = i?.[u],
                r.hasOwnProperty(u) && l !== c && (l != null || c != null))
                    if (u === `style`)
                        if (c) {
                            for (s in c)
                                !c.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n ||= {},
                                n[s] = ``);
                            for (s in l)
                                l.hasOwnProperty(s) && c[s] !== l[s] && (n ||= {},
                                n[s] = l[s])
                        } else
                            n || (o ||= [],
                            o.push(u, n)),
                            n = l;
                    else
                        u === `dangerouslySetInnerHTML` ? (l = l ? l.__html : void 0,
                        c = c ? c.__html : void 0,
                        l != null && c !== l && (o ||= []).push(u, l)) : u === `children` ? typeof l != `string` && typeof l != `number` || (o ||= []).push(u, `` + l) : u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && (a.hasOwnProperty(u) ? (l != null && u === `onScroll` && z(`scroll`, e),
                        o || c === l || (o = [])) : (o ||= []).push(u, l))
            }
            n && (o ||= []).push(`style`, n);
            var u = o;
            (t.updateQueue = u) && (t.flags |= 4)
        }
    }
      , uc = function(e, t, n, r) {
        n !== r && (t.flags |= 4)
    };
    function dc(e, t) {
        if (!U)
            switch (e.tailMode) {
            case `hidden`:
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case `collapsed`:
                n = e.tail;
                for (var r = null; n !== null; )
                    n.alternate !== null && (r = n),
                    n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
            }
    }
    function fc(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , r = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                r |= i.subtreeFlags & 14680064,
                r |= i.flags & 14680064,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                r |= i.subtreeFlags,
                r |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= r,
        e.childLanes = n,
        t
    }
    function pc(e, t, n) {
        var i = t.pendingProps;
        switch (Ca(t),
        t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return fc(t),
            null;
        case 1:
            return ea(t.type) && ta(),
            fc(t),
            null;
        case 3:
            return i = t.stateNode,
            _o(),
            B(Zi),
            B(Xi),
            So(),
            i.pendingContext && (i.context = i.pendingContext,
            i.pendingContext = null),
            (e === null || e.child === null) && (ja(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
            Ea !== null && (wl(Ea),
            Ea = null))),
            fc(t),
            null;
        case 5:
            yo(t);
            var o = ho(mo.current);
            if (n = t.type,
            e !== null && t.stateNode != null)
                lc(e, t, n, i, o),
                e.ref !== t.ref && (t.flags |= 512,
                t.flags |= 2097152);
            else {
                if (!i) {
                    if (t.stateNode === null)
                        throw Error(r(166));
                    return fc(t),
                    null
                }
                if (e = ho(fo.current),
                ja(t)) {
                    i = t.stateNode,
                    n = t.type;
                    var s = t.memoizedProps;
                    switch (i[Ii] = t,
                    i[Li] = s,
                    e = (t.mode & 1) != 0,
                    n) {
                    case `dialog`:
                        z(`cancel`, i),
                        z(`close`, i);
                        break;
                    case `iframe`:
                    case `object`:
                    case `embed`:
                        z(`load`, i);
                        break;
                    case `video`:
                    case `audio`:
                        for (o = 0; o < oi.length; o++)
                            z(oi[o], i);
                        break;
                    case `source`:
                        z(`error`, i);
                        break;
                    case `img`:
                    case `image`:
                    case `link`:
                        z(`error`, i),
                        z(`load`, i);
                        break;
                    case `details`:
                        z(`toggle`, i);
                        break;
                    case `input`:
                        ve(i, s),
                        z(`invalid`, i);
                        break;
                    case `select`:
                        i._wrapperState = {
                            wasMultiple: !!s.multiple
                        },
                        z(`invalid`, i);
                        break;
                    case `textarea`:
                        Ee(i, s),
                        z(`invalid`, i)
                    }
                    for (var c in I(n, s),
                    o = null,
                    s)
                        if (s.hasOwnProperty(c)) {
                            var l = s[c];
                            c === `children` ? typeof l == `string` ? i.textContent !== l && (!0 !== s.suppressHydrationWarning && Si(i.textContent, l, e),
                            o = [`children`, l]) : typeof l == `number` && i.textContent !== `` + l && (!0 !== s.suppressHydrationWarning && Si(i.textContent, l, e),
                            o = [`children`, `` + l]) : a.hasOwnProperty(c) && l != null && c === `onScroll` && z(`scroll`, i)
                        }
                    switch (n) {
                    case `input`:
                        me(i),
                        xe(i, s, !0);
                        break;
                    case `textarea`:
                        me(i),
                        Oe(i);
                        break;
                    case `select`:
                    case `option`:
                        break;
                    default:
                        typeof s.onClick == `function` && (i.onclick = Ci)
                    }
                    i = o,
                    t.updateQueue = i,
                    i !== null && (t.flags |= 4)
                } else {
                    c = o.nodeType === 9 ? o : o.ownerDocument,
                    e === `http://www.w3.org/1999/xhtml` && (e = ke(n)),
                    e === `http://www.w3.org/1999/xhtml` ? n === `script` ? (e = c.createElement(`div`),
                    e.innerHTML = `<script><\/script>`,
                    e = e.removeChild(e.firstChild)) : typeof i.is == `string` ? e = c.createElement(n, {
                        is: i.is
                    }) : (e = c.createElement(n),
                    n === `select` && (c = e,
                    i.multiple ? c.multiple = !0 : i.size && (c.size = i.size))) : e = c.createElementNS(e, n),
                    e[Ii] = t,
                    e[Li] = i,
                    cc(e, t, !1, !1),
                    t.stateNode = e;
                    a: {
                        switch (c = ze(n, i),
                        n) {
                        case `dialog`:
                            z(`cancel`, e),
                            z(`close`, e),
                            o = i;
                            break;
                        case `iframe`:
                        case `object`:
                        case `embed`:
                            z(`load`, e),
                            o = i;
                            break;
                        case `video`:
                        case `audio`:
                            for (o = 0; o < oi.length; o++)
                                z(oi[o], e);
                            o = i;
                            break;
                        case `source`:
                            z(`error`, e),
                            o = i;
                            break;
                        case `img`:
                        case `image`:
                        case `link`:
                            z(`error`, e),
                            z(`load`, e),
                            o = i;
                            break;
                        case `details`:
                            z(`toggle`, e),
                            o = i;
                            break;
                        case `input`:
                            ve(e, i),
                            o = _e(e, i),
                            z(`invalid`, e);
                            break;
                        case `option`:
                            o = i;
                            break;
                        case `select`:
                            e._wrapperState = {
                                wasMultiple: !!i.multiple
                            },
                            o = P({}, i, {
                                value: void 0
                            }),
                            z(`invalid`, e);
                            break;
                        case `textarea`:
                            Ee(e, i),
                            o = Te(e, i),
                            z(`invalid`, e);
                            break;
                        default:
                            o = i
                        }
                        for (s in I(n, o),
                        l = o,
                        l)
                            if (l.hasOwnProperty(s)) {
                                var u = l[s];
                                s === `style` ? Le(e, u) : s === `dangerouslySetInnerHTML` ? (u = u ? u.__html : void 0,
                                u != null && Me(e, u)) : s === `children` ? typeof u == `string` ? (n !== `textarea` || u !== ``) && Ne(e, u) : typeof u == `number` && Ne(e, `` + u) : s !== `suppressContentEditableWarning` && s !== `suppressHydrationWarning` && s !== `autoFocus` && (a.hasOwnProperty(s) ? u != null && s === `onScroll` && z(`scroll`, e) : u != null && S(e, s, u, c))
                            }
                        switch (n) {
                        case `input`:
                            me(e),
                            xe(e, i, !1);
                            break;
                        case `textarea`:
                            me(e),
                            Oe(e);
                            break;
                        case `option`:
                            i.value != null && e.setAttribute(`value`, `` + de(i.value));
                            break;
                        case `select`:
                            e.multiple = !!i.multiple,
                            s = i.value,
                            s == null ? i.defaultValue != null && we(e, !!i.multiple, i.defaultValue, !0) : we(e, !!i.multiple, s, !1);
                            break;
                        default:
                            typeof o.onClick == `function` && (e.onclick = Ci)
                        }
                        switch (n) {
                        case `button`:
                        case `input`:
                        case `select`:
                        case `textarea`:
                            i = !!i.autoFocus;
                            break a;
                        case `img`:
                            i = !0;
                            break a;
                        default:
                            i = !1
                        }
                    }
                    i && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512,
                t.flags |= 2097152)
            }
            return fc(t),
            null;
        case 6:
            if (e && t.stateNode != null)
                uc(e, t, e.memoizedProps, i);
            else {
                if (typeof i != `string` && t.stateNode === null)
                    throw Error(r(166));
                if (n = ho(mo.current),
                ho(fo.current),
                ja(t)) {
                    if (i = t.stateNode,
                    n = t.memoizedProps,
                    i[Ii] = t,
                    (s = i.nodeValue !== n) && (e = wa,
                    e !== null))
                        switch (e.tag) {
                        case 3:
                            Si(i.nodeValue, n, (e.mode & 1) != 0);
                            break;
                        case 5:
                            !0 !== e.memoizedProps.suppressHydrationWarning && Si(i.nodeValue, n, (e.mode & 1) != 0)
                        }
                    s && (t.flags |= 4)
                } else
                    i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i),
                    i[Ii] = t,
                    t.stateNode = i
            }
            return fc(t),
            null;
        case 13:
            if (B(G),
            i = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (U && Ta !== null && t.mode & 1 && !(t.flags & 128))
                    Ma(),
                    Na(),
                    t.flags |= 98560,
                    s = !1;
                else if (s = ja(t),
                i !== null && i.dehydrated !== null) {
                    if (e === null) {
                        if (!s)
                            throw Error(r(318));
                        if (s = t.memoizedState,
                        s = s === null ? null : s.dehydrated,
                        !s)
                            throw Error(r(317));
                        s[Ii] = t
                    } else
                        Na(),
                        !(t.flags & 128) && (t.memoizedState = null),
                        t.flags |= 4;
                    fc(t),
                    s = !1
                } else
                    Ea !== null && (wl(Ea),
                    Ea = null),
                    s = !0;
                if (!s)
                    return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n,
            t) : (i = i !== null,
            i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192,
            t.mode & 1 && (e === null || G.current & 1 ? Qc === 0 && (Qc = 3) : Pl())),
            t.updateQueue !== null && (t.flags |= 4),
            fc(t),
            null);
        case 4:
            return _o(),
            e === null && fi(t.stateNode.containerInfo),
            fc(t),
            null;
        case 10:
            return qa(t.type._context),
            fc(t),
            null;
        case 17:
            return ea(t.type) && ta(),
            fc(t),
            null;
        case 19:
            if (B(G),
            s = t.memoizedState,
            s === null)
                return fc(t),
                null;
            if (i = (t.flags & 128) != 0,
            c = s.rendering,
            c === null)
                if (i)
                    dc(s, !1);
                else {
                    if (Qc !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null; ) {
                            if (c = bo(e),
                            c !== null) {
                                for (t.flags |= 128,
                                dc(s, !1),
                                i = c.updateQueue,
                                i !== null && (t.updateQueue = i,
                                t.flags |= 4),
                                t.subtreeFlags = 0,
                                i = n,
                                n = t.child; n !== null; )
                                    s = n,
                                    e = i,
                                    s.flags &= 14680066,
                                    c = s.alternate,
                                    c === null ? (s.childLanes = 0,
                                    s.lanes = e,
                                    s.child = null,
                                    s.subtreeFlags = 0,
                                    s.memoizedProps = null,
                                    s.memoizedState = null,
                                    s.updateQueue = null,
                                    s.dependencies = null,
                                    s.stateNode = null) : (s.childLanes = c.childLanes,
                                    s.lanes = c.lanes,
                                    s.child = c.child,
                                    s.subtreeFlags = 0,
                                    s.deletions = null,
                                    s.memoizedProps = c.memoizedProps,
                                    s.memoizedState = c.memoizedState,
                                    s.updateQueue = c.updateQueue,
                                    s.type = c.type,
                                    e = c.dependencies,
                                    s.dependencies = e === null ? null : {
                                        lanes: e.lanes,
                                        firstContext: e.firstContext
                                    }),
                                    n = n.sibling;
                                return V(G, G.current & 1 | 2),
                                t.child
                            }
                            e = e.sibling
                        }
                    s.tail !== null && yt() > ol && (t.flags |= 128,
                    i = !0,
                    dc(s, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = bo(c),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        n = e.updateQueue,
                        n !== null && (t.updateQueue = n,
                        t.flags |= 4),
                        dc(s, !0),
                        s.tail === null && s.tailMode === `hidden` && !c.alternate && !U)
                            return fc(t),
                            null
                    } else
                        2 * yt() - s.renderingStartTime > ol && n !== 1073741824 && (t.flags |= 128,
                        i = !0,
                        dc(s, !1),
                        t.lanes = 4194304);
                s.isBackwards ? (c.sibling = t.child,
                t.child = c) : (n = s.last,
                n === null ? t.child = c : n.sibling = c,
                s.last = c)
            }
            return s.tail === null ? (fc(t),
            null) : (t = s.tail,
            s.rendering = t,
            s.tail = t.sibling,
            s.renderingStartTime = yt(),
            t.sibling = null,
            n = G.current,
            V(G, i ? n & 1 | 2 : n & 1),
            t);
        case 22:
        case 23:
            return Al(),
            i = t.memoizedState !== null,
            e !== null && e.memoizedState !== null !== i && (t.flags |= 8192),
            i && t.mode & 1 ? Xc & 1073741824 && (fc(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : fc(t),
            null;
        case 24:
            return null;
        case 25:
            return null
        }
        throw Error(r(156, t.tag))
    }
    function mc(e, t) {
        switch (Ca(t),
        t.tag) {
        case 1:
            return ea(t.type) && ta(),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return _o(),
            B(Zi),
            B(Xi),
            So(),
            e = t.flags,
            e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
            t) : null;
        case 5:
            return yo(t),
            null;
        case 13:
            if (B(G),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(r(340));
                Na()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return B(G),
            null;
        case 4:
            return _o(),
            null;
        case 10:
            return qa(t.type._context),
            null;
        case 22:
        case 23:
            return Al(),
            null;
        case 24:
            return null;
        default:
            return null
        }
    }
    var hc = !1
      , gc = !1
      , _c = typeof WeakSet == `function` ? WeakSet : Set
      , K = null;
    function vc(e, t) {
        var n = e.ref;
        if (n !== null)
            if (typeof n == `function`)
                try {
                    n(null)
                } catch (n) {
                    Wl(e, t, n)
                }
            else
                n.current = null
    }
    function yc(e, t, n) {
        try {
            n()
        } catch (n) {
            Wl(e, t, n)
        }
    }
    var bc = !1;
    function xc(e, t) {
        if (wi = gn,
        e = Lr(),
        Rr(e)) {
            if (`selectionStart`in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                a: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var i = n.getSelection && n.getSelection();
                    if (i && i.rangeCount !== 0) {
                        n = i.anchorNode;
                        var a = i.anchorOffset
                          , o = i.focusNode;
                        i = i.focusOffset;
                        try {
                            n.nodeType,
                            o.nodeType
                        } catch {
                            n = null;
                            break a
                        }
                        var s = 0
                          , c = -1
                          , l = -1
                          , u = 0
                          , d = 0
                          , f = e
                          , p = null;
                        b: for (; ; ) {
                            for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a),
                            f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i),
                            f.nodeType === 3 && (s += f.nodeValue.length),
                            (m = f.firstChild) !== null; )
                                p = f,
                                f = m;
                            for (; ; ) {
                                if (f === e)
                                    break b;
                                if (p === n && ++u === a && (c = s),
                                p === o && ++d === i && (l = s),
                                (m = f.nextSibling) !== null)
                                    break;
                                f = p,
                                p = f.parentNode
                            }
                            f = m
                        }
                        n = c === -1 || l === -1 ? null : {
                            start: c,
                            end: l
                        }
                    } else
                        n = null
                }
            n ||= {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (Ti = {
            focusedElem: e,
            selectionRange: n
        },
        gn = !1,
        K = t; K !== null; )
            if (t = K,
            e = t.child,
            t.subtreeFlags & 1028 && e !== null)
                e.return = t,
                K = e;
            else
                for (; K !== null; ) {
                    t = K;
                    try {
                        var h = t.alternate;
                        if (t.flags & 1024)
                            switch (t.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (h !== null) {
                                    var g = h.memoizedProps
                                      , _ = h.memoizedState
                                      , v = t.stateNode;
                                    v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : xs(t.type, g), _)
                                }
                                break;
                            case 3:
                                var y = t.stateNode.containerInfo;
                                y.nodeType === 1 ? y.textContent = `` : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error(r(163))
                            }
                    } catch (e) {
                        Wl(t, t.return, e)
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        K = e;
                        break
                    }
                    K = t.return
                }
        return h = bc,
        bc = !1,
        h
    }
    function Sc(e, t, n) {
        var r = t.updateQueue;
        if (r = r === null ? null : r.lastEffect,
        r !== null) {
            var i = r = r.next;
            do {
                if ((i.tag & e) === e) {
                    var a = i.destroy;
                    i.destroy = void 0,
                    a !== void 0 && yc(t, n, a)
                }
                i = i.next
            } while (i !== r)
        }
    }
    function Cc(e, t) {
        if (t = t.updateQueue,
        t = t === null ? null : t.lastEffect,
        t !== null) {
            var n = t = t.next;
            do {
                if ((n.tag & e) === e) {
                    var r = n.create;
                    n.destroy = r()
                }
                n = n.next
            } while (n !== t)
        }
    }
    function wc(e) {
        var t = e.ref;
        if (t !== null) {
            var n = e.stateNode;
            switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
            }
            typeof t == `function` ? t(e) : t.current = e
        }
    }
    function Tc(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        Tc(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && (delete t[Ii],
        delete t[Li],
        delete t[zi],
        delete t[Bi],
        delete t[Vi])),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    function Ec(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }
    function Dc(e) {
        a: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || Ec(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.flags & 2 || e.child === null || e.tag === 4)
                    continue a;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function Oc(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6)
            e = e.stateNode,
            t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
            t.insertBefore(e, n)) : (t = n,
            t.appendChild(e)),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = Ci));
        else if (r !== 4 && (e = e.child,
        e !== null))
            for (Oc(e, t, n),
            e = e.sibling; e !== null; )
                Oc(e, t, n),
                e = e.sibling
    }
    function kc(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (r !== 4 && (e = e.child,
        e !== null))
            for (kc(e, t, n),
            e = e.sibling; e !== null; )
                kc(e, t, n),
                e = e.sibling
    }
    var Ac = null
      , jc = !1;
    function Mc(e, t, n) {
        for (n = n.child; n !== null; )
            Nc(e, t, n),
            n = n.sibling
    }
    function Nc(e, t, n) {
        if (Dt && typeof Dt.onCommitFiberUnmount == `function`)
            try {
                Dt.onCommitFiberUnmount(Et, n)
            } catch {}
        switch (n.tag) {
        case 5:
            gc || vc(n, t);
        case 6:
            var r = Ac
              , i = jc;
            Ac = null,
            Mc(e, t, n),
            Ac = r,
            jc = i,
            Ac !== null && (jc ? (e = Ac,
            n = n.stateNode,
            e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ac.removeChild(n.stateNode));
            break;
        case 18:
            Ac !== null && (jc ? (e = Ac,
            n = n.stateNode,
            e.nodeType === 8 ? Mi(e.parentNode, n) : e.nodeType === 1 && Mi(e, n),
            mn(e)) : Mi(Ac, n.stateNode));
            break;
        case 4:
            r = Ac,
            i = jc,
            Ac = n.stateNode.containerInfo,
            jc = !0,
            Mc(e, t, n),
            Ac = r,
            jc = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!gc && (r = n.updateQueue,
            r !== null && (r = r.lastEffect,
            r !== null))) {
                i = r = r.next;
                do {
                    var a = i
                      , o = a.destroy;
                    a = a.tag,
                    o !== void 0 && (a & 2 || a & 4) && yc(n, t, o),
                    i = i.next
                } while (i !== r)
            }
            Mc(e, t, n);
            break;
        case 1:
            if (!gc && (vc(n, t),
            r = n.stateNode,
            typeof r.componentWillUnmount == `function`))
                try {
                    r.props = n.memoizedProps,
                    r.state = n.memoizedState,
                    r.componentWillUnmount()
                } catch (e) {
                    Wl(n, t, e)
                }
            Mc(e, t, n);
            break;
        case 21:
            Mc(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (gc = (r = gc) || n.memoizedState !== null,
            Mc(e, t, n),
            gc = r) : Mc(e, t, n);
            break;
        default:
            Mc(e, t, n)
        }
    }
    function Pc(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new _c),
            t.forEach(function(t) {
                var r = Jl.bind(null, e, t);
                n.has(t) || (n.add(t),
                t.then(r, r))
            })
        }
    }
    function Fc(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var i = 0; i < n.length; i++) {
                var a = n[i];
                try {
                    var o = e
                      , s = t
                      , c = s;
                    a: for (; c !== null; ) {
                        switch (c.tag) {
                        case 5:
                            Ac = c.stateNode,
                            jc = !1;
                            break a;
                        case 3:
                            Ac = c.stateNode.containerInfo,
                            jc = !0;
                            break a;
                        case 4:
                            Ac = c.stateNode.containerInfo,
                            jc = !0;
                            break a
                        }
                        c = c.return
                    }
                    if (Ac === null)
                        throw Error(r(160));
                    Nc(o, s, a),
                    Ac = null,
                    jc = !1;
                    var l = a.alternate;
                    l !== null && (l.return = null),
                    a.return = null
                } catch (e) {
                    Wl(a, t, e)
                }
            }
        if (t.subtreeFlags & 12854)
            for (t = t.child; t !== null; )
                Ic(t, e),
                t = t.sibling
    }
    function Ic(e, t) {
        var n = e.alternate
          , i = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Fc(t, e),
            Lc(e),
            i & 4) {
                try {
                    Sc(3, e, e.return),
                    Cc(3, e)
                } catch (t) {
                    Wl(e, e.return, t)
                }
                try {
                    Sc(5, e, e.return)
                } catch (t) {
                    Wl(e, e.return, t)
                }
            }
            break;
        case 1:
            Fc(t, e),
            Lc(e),
            i & 512 && n !== null && vc(n, n.return);
            break;
        case 5:
            if (Fc(t, e),
            Lc(e),
            i & 512 && n !== null && vc(n, n.return),
            e.flags & 32) {
                var a = e.stateNode;
                try {
                    Ne(a, ``)
                } catch (t) {
                    Wl(e, e.return, t)
                }
            }
            if (i & 4 && (a = e.stateNode,
            a != null)) {
                var o = e.memoizedProps
                  , s = n === null ? o : n.memoizedProps
                  , c = e.type
                  , l = e.updateQueue;
                if (e.updateQueue = null,
                l !== null)
                    try {
                        c === `input` && o.type === `radio` && o.name != null && ye(a, o),
                        ze(c, s);
                        var u = ze(c, o);
                        for (s = 0; s < l.length; s += 2) {
                            var d = l[s]
                              , f = l[s + 1];
                            d === `style` ? Le(a, f) : d === `dangerouslySetInnerHTML` ? Me(a, f) : d === `children` ? Ne(a, f) : S(a, d, f, u)
                        }
                        switch (c) {
                        case `input`:
                            be(a, o);
                            break;
                        case `textarea`:
                            De(a, o);
                            break;
                        case `select`:
                            var p = a._wrapperState.wasMultiple;
                            a._wrapperState.wasMultiple = !!o.multiple;
                            var m = o.value;
                            m == null ? p !== !!o.multiple && (o.defaultValue == null ? we(a, !!o.multiple, o.multiple ? [] : ``, !1) : we(a, !!o.multiple, o.defaultValue, !0)) : we(a, !!o.multiple, m, !1)
                        }
                        a[Li] = o
                    } catch (t) {
                        Wl(e, e.return, t)
                    }
            }
            break;
        case 6:
            if (Fc(t, e),
            Lc(e),
            i & 4) {
                if (e.stateNode === null)
                    throw Error(r(162));
                a = e.stateNode,
                o = e.memoizedProps;
                try {
                    a.nodeValue = o
                } catch (t) {
                    Wl(e, e.return, t)
                }
            }
            break;
        case 3:
            if (Fc(t, e),
            Lc(e),
            i & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    mn(t.containerInfo)
                } catch (t) {
                    Wl(e, e.return, t)
                }
            break;
        case 4:
            Fc(t, e),
            Lc(e);
            break;
        case 13:
            Fc(t, e),
            Lc(e),
            a = e.child,
            a.flags & 8192 && (o = a.memoizedState !== null,
            a.stateNode.isHidden = o,
            !o || a.alternate !== null && a.alternate.memoizedState !== null || (al = yt())),
            i & 4 && Pc(e);
            break;
        case 22:
            if (d = n !== null && n.memoizedState !== null,
            e.mode & 1 ? (gc = (u = gc) || d,
            Fc(t, e),
            gc = u) : Fc(t, e),
            Lc(e),
            i & 8192) {
                if (u = e.memoizedState !== null,
                (e.stateNode.isHidden = u) && !d && e.mode & 1)
                    for (K = e,
                    d = e.child; d !== null; ) {
                        for (f = K = d; K !== null; ) {
                            switch (p = K,
                            m = p.child,
                            p.tag) {
                            case 0:
                            case 11:
                            case 14:
                            case 15:
                                Sc(4, p, p.return);
                                break;
                            case 1:
                                vc(p, p.return);
                                var h = p.stateNode;
                                if (typeof h.componentWillUnmount == `function`) {
                                    i = p,
                                    n = p.return;
                                    try {
                                        t = i,
                                        h.props = t.memoizedProps,
                                        h.state = t.memoizedState,
                                        h.componentWillUnmount()
                                    } catch (e) {
                                        Wl(i, n, e)
                                    }
                                }
                                break;
                            case 5:
                                vc(p, p.return);
                                break;
                            case 22:
                                if (p.memoizedState !== null) {
                                    Vc(f);
                                    continue
                                }
                            }
                            m === null ? Vc(f) : (m.return = p,
                            K = m)
                        }
                        d = d.sibling
                    }
                a: for (d = null,
                f = e; ; ) {
                    if (f.tag === 5) {
                        if (d === null) {
                            d = f;
                            try {
                                a = f.stateNode,
                                u ? (o = a.style,
                                typeof o.setProperty == `function` ? o.setProperty(`display`, `none`, `important`) : o.display = `none`) : (c = f.stateNode,
                                l = f.memoizedProps.style,
                                s = l != null && l.hasOwnProperty(`display`) ? l.display : null,
                                c.style.display = Ie(`display`, s))
                            } catch (t) {
                                Wl(e, e.return, t)
                            }
                        }
                    } else if (f.tag === 6) {
                        if (d === null)
                            try {
                                f.stateNode.nodeValue = u ? `` : f.memoizedProps
                            } catch (t) {
                                Wl(e, e.return, t)
                            }
                    } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                        f.child.return = f,
                        f = f.child;
                        continue
                    }
                    if (f === e)
                        break a;
                    for (; f.sibling === null; ) {
                        if (f.return === null || f.return === e)
                            break a;
                        d === f && (d = null),
                        f = f.return
                    }
                    d === f && (d = null),
                    f.sibling.return = f.return,
                    f = f.sibling
                }
            }
            break;
        case 19:
            Fc(t, e),
            Lc(e),
            i & 4 && Pc(e);
            break;
        case 21:
            break;
        default:
            Fc(t, e),
            Lc(e)
        }
    }
    function Lc(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                a: {
                    for (var n = e.return; n !== null; ) {
                        if (Ec(n)) {
                            var i = n;
                            break a
                        }
                        n = n.return
                    }
                    throw Error(r(160))
                }
                switch (i.tag) {
                case 5:
                    var a = i.stateNode;
                    i.flags & 32 && (Ne(a, ``),
                    i.flags &= -33),
                    kc(e, Dc(e), a);
                    break;
                case 3:
                case 4:
                    var o = i.stateNode.containerInfo;
                    Oc(e, Dc(e), o);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (t) {
                Wl(e, e.return, t)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Rc(e, t, n) {
        K = e,
        zc(e, t, n)
    }
    function zc(e, t, n) {
        for (var r = (e.mode & 1) != 0; K !== null; ) {
            var i = K
              , a = i.child;
            if (i.tag === 22 && r) {
                var o = i.memoizedState !== null || hc;
                if (!o) {
                    var s = i.alternate
                      , c = s !== null && s.memoizedState !== null || gc;
                    s = hc;
                    var l = gc;
                    if (hc = o,
                    (gc = c) && !l)
                        for (K = i; K !== null; )
                            o = K,
                            c = o.child,
                            o.tag === 22 && o.memoizedState !== null || c === null ? Hc(i) : (c.return = o,
                            K = c);
                    for (; a !== null; )
                        K = a,
                        zc(a, t, n),
                        a = a.sibling;
                    K = i,
                    hc = s,
                    gc = l
                }
                Bc(e, t, n)
            } else
                i.subtreeFlags & 8772 && a !== null ? (a.return = i,
                K = a) : Bc(e, t, n)
        }
    }
    function Bc(e) {
        for (; K !== null; ) {
            var t = K;
            if (t.flags & 8772) {
                var n = t.alternate;
                try {
                    if (t.flags & 8772)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            gc || Cc(5, t);
                            break;
                        case 1:
                            var i = t.stateNode;
                            if (t.flags & 4 && !gc)
                                if (n === null)
                                    i.componentDidMount();
                                else {
                                    var a = t.elementType === t.type ? n.memoizedProps : xs(t.type, n.memoizedProps);
                                    i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate)
                                }
                            var o = t.updateQueue;
                            o !== null && lo(t, o, i);
                            break;
                        case 3:
                            var s = t.updateQueue;
                            if (s !== null) {
                                if (n = null,
                                t.child !== null)
                                    switch (t.child.tag) {
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode
                                    }
                                lo(t, s, n)
                            }
                            break;
                        case 5:
                            var c = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = c;
                                var l = t.memoizedProps;
                                switch (t.type) {
                                case `button`:
                                case `input`:
                                case `select`:
                                case `textarea`:
                                    l.autoFocus && n.focus();
                                    break;
                                case `img`:
                                    l.src && (n.src = l.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var u = t.alternate;
                                if (u !== null) {
                                    var d = u.memoizedState;
                                    if (d !== null) {
                                        var f = d.dehydrated;
                                        f !== null && mn(f)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(r(163))
                        }
                    gc || t.flags & 512 && wc(t)
                } catch (e) {
                    Wl(t, t.return, e)
                }
            }
            if (t === e) {
                K = null;
                break
            }
            if (n = t.sibling,
            n !== null) {
                n.return = t.return,
                K = n;
                break
            }
            K = t.return
        }
    }
    function Vc(e) {
        for (; K !== null; ) {
            var t = K;
            if (t === e) {
                K = null;
                break
            }
            var n = t.sibling;
            if (n !== null) {
                n.return = t.return,
                K = n;
                break
            }
            K = t.return
        }
    }
    function Hc(e) {
        for (; K !== null; ) {
            var t = K;
            try {
                switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Cc(4, t)
                    } catch (e) {
                        Wl(t, n, e)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == `function`) {
                        var i = t.return;
                        try {
                            r.componentDidMount()
                        } catch (e) {
                            Wl(t, i, e)
                        }
                    }
                    var a = t.return;
                    try {
                        wc(t)
                    } catch (e) {
                        Wl(t, a, e)
                    }
                    break;
                case 5:
                    var o = t.return;
                    try {
                        wc(t)
                    } catch (e) {
                        Wl(t, o, e)
                    }
                }
            } catch (e) {
                Wl(t, t.return, e)
            }
            if (t === e) {
                K = null;
                break
            }
            var s = t.sibling;
            if (s !== null) {
                s.return = t.return,
                K = s;
                break
            }
            K = t.return
        }
    }
    var Uc = Math.ceil
      , Wc = C.ReactCurrentDispatcher
      , Gc = C.ReactCurrentOwner
      , Kc = C.ReactCurrentBatchConfig
      , q = 0
      , qc = null
      , Jc = null
      , Yc = 0
      , Xc = 0
      , Zc = Ji(0)
      , Qc = 0
      , $c = null
      , el = 0
      , tl = 0
      , nl = 0
      , rl = null
      , il = null
      , al = 0
      , ol = 1 / 0
      , sl = null
      , cl = !1
      , ll = null
      , ul = null
      , dl = !1
      , fl = null
      , pl = 0
      , ml = 0
      , hl = null
      , gl = -1
      , _l = 0;
    function vl() {
        return q & 6 ? yt() : gl === -1 ? gl = yt() : gl
    }
    function yl(e) {
        return e.mode & 1 ? q & 2 && Yc !== 0 ? Yc & -Yc : Fa.transition === null ? (e = L,
        e === 0 ? (e = window.event,
        e = e === void 0 ? 16 : Sn(e.type),
        e) : e) : (_l === 0 && (_l = Bt()),
        _l) : 1
    }
    function bl(e, t, n, i) {
        if (50 < ml)
            throw ml = 0,
            hl = null,
            Error(r(185));
        Ht(e, n, i),
        (!(q & 2) || e !== qc) && (e === qc && (!(q & 2) && (tl |= n),
        Qc === 4 && El(e, Yc)),
        xl(e, i),
        n === 1 && q === 0 && !(t.mode & 1) && (ol = yt() + 500,
        sa && ua()))
    }
    function xl(e, t) {
        var n = e.callbackNode;
        Rt(e, t);
        var r = It(e, e === qc ? Yc : 0);
        if (r === 0)
            n !== null && gt(n),
            e.callbackNode = null,
            e.callbackPriority = 0;
        else if (t = r & -r,
        e.callbackPriority !== t) {
            if (n != null && gt(n),
            t === 1)
                e.tag === 0 ? H(Dl.bind(null, e)) : la(Dl.bind(null, e)),
                Ai(function() {
                    !(q & 6) && ua()
                }),
                n = null;
            else {
                switch (Gt(r)) {
                case 1:
                    n = xt;
                    break;
                case 4:
                    n = St;
                    break;
                case 16:
                    n = Ct;
                    break;
                case 536870912:
                    n = Tt;
                    break;
                default:
                    n = Ct
                }
                n = Xl(n, Sl.bind(null, e))
            }
            e.callbackPriority = t,
            e.callbackNode = n
        }
    }
    function Sl(e, t) {
        if (gl = -1,
        _l = 0,
        q & 6)
            throw Error(r(327));
        var n = e.callbackNode;
        if (Hl() && e.callbackNode !== n)
            return null;
        var i = It(e, e === qc ? Yc : 0);
        if (i === 0)
            return null;
        if (i & 30 || (i & e.expiredLanes) !== 0 || t)
            t = Fl(e, i);
        else {
            t = i;
            var a = q;
            q |= 2;
            var o = Nl();
            (qc !== e || Yc !== t) && (sl = null,
            ol = yt() + 500,
            jl(e, t));
            do
                try {
                    Ll();
                    break
                } catch (t) {
                    Ml(e, t)
                }
            while (1);
            Ka(),
            Wc.current = o,
            q = a,
            Jc === null ? (qc = null,
            Yc = 0,
            t = Qc) : t = 0
        }
        if (t !== 0) {
            if (t === 2 && (a = zt(e),
            a !== 0 && (i = a,
            t = Cl(e, a))),
            t === 1)
                throw n = $c,
                jl(e, 0),
                El(e, i),
                xl(e, yt()),
                n;
            if (t === 6)
                El(e, i);
            else {
                if (a = e.current.alternate,
                !(i & 30) && !Tl(a) && (t = Fl(e, i),
                t === 2 && (o = zt(e),
                o !== 0 && (i = o,
                t = Cl(e, o))),
                t === 1))
                    throw n = $c,
                    jl(e, 0),
                    El(e, i),
                    xl(e, yt()),
                    n;
                switch (e.finishedWork = a,
                e.finishedLanes = i,
                t) {
                case 0:
                case 1:
                    throw Error(r(345));
                case 2:
                    Bl(e, il, sl);
                    break;
                case 3:
                    if (El(e, i),
                    (i & 130023424) === i && (t = al + 500 - yt(),
                    10 < t)) {
                        if (It(e, 0) !== 0)
                            break;
                        if (a = e.suspendedLanes,
                        (a & i) !== i) {
                            vl(),
                            e.pingedLanes |= e.suspendedLanes & a;
                            break
                        }
                        e.timeoutHandle = Di(Bl.bind(null, e, il, sl), t);
                        break
                    }
                    Bl(e, il, sl);
                    break;
                case 4:
                    if (El(e, i),
                    (i & 4194240) === i)
                        break;
                    for (t = e.eventTimes,
                    a = -1; 0 < i; ) {
                        var s = 31 - kt(i);
                        o = 1 << s,
                        s = t[s],
                        s > a && (a = s),
                        i &= ~o
                    }
                    if (i = a,
                    i = yt() - i,
                    i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Uc(i / 1960)) - i,
                    10 < i) {
                        e.timeoutHandle = Di(Bl.bind(null, e, il, sl), i);
                        break
                    }
                    Bl(e, il, sl);
                    break;
                case 5:
                    Bl(e, il, sl);
                    break;
                default:
                    throw Error(r(329))
                }
            }
        }
        return xl(e, yt()),
        e.callbackNode === n ? Sl.bind(null, e) : null
    }
    function Cl(e, t) {
        var n = rl;
        return e.current.memoizedState.isDehydrated && (jl(e, t).flags |= 256),
        e = Fl(e, t),
        e !== 2 && (t = il,
        il = n,
        t !== null && wl(t)),
        e
    }
    function wl(e) {
        il === null ? il = e : il.push.apply(il, e)
    }
    function Tl(e) {
        for (var t = e; ; ) {
            if (t.flags & 16384) {
                var n = t.updateQueue;
                if (n !== null && (n = n.stores,
                n !== null))
                    for (var r = 0; r < n.length; r++) {
                        var i = n[r]
                          , a = i.getSnapshot;
                        i = i.value;
                        try {
                            if (!Mr(a(), i))
                                return !1
                        } catch {
                            return !1
                        }
                    }
            }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function El(e, t) {
        for (t &= ~nl,
        t &= ~tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes; 0 < t; ) {
            var n = 31 - kt(t)
              , r = 1 << n;
            e[n] = -1,
            t &= ~r
        }
    }
    function Dl(e) {
        if (q & 6)
            throw Error(r(327));
        Hl();
        var t = It(e, 0);
        if (!(t & 1))
            return xl(e, yt()),
            null;
        var n = Fl(e, t);
        if (e.tag !== 0 && n === 2) {
            var i = zt(e);
            i !== 0 && (t = i,
            n = Cl(e, i))
        }
        if (n === 1)
            throw n = $c,
            jl(e, 0),
            El(e, t),
            xl(e, yt()),
            n;
        if (n === 6)
            throw Error(r(345));
        return e.finishedWork = e.current.alternate,
        e.finishedLanes = t,
        Bl(e, il, sl),
        xl(e, yt()),
        null
    }
    function Ol(e, t) {
        var n = q;
        q |= 1;
        try {
            return e(t)
        } finally {
            q = n,
            q === 0 && (ol = yt() + 500,
            sa && ua())
        }
    }
    function kl(e) {
        fl !== null && fl.tag === 0 && !(q & 6) && Hl();
        var t = q;
        q |= 1;
        var n = Kc.transition
          , r = L;
        try {
            if (Kc.transition = null,
            L = 1,
            e)
                return e()
        } finally {
            L = r,
            Kc.transition = n,
            q = t,
            !(q & 6) && ua()
        }
    }
    function Al() {
        Xc = Zc.current,
        B(Zc)
    }
    function jl(e, t) {
        e.finishedWork = null,
        e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1,
        Oi(n)),
        Jc !== null)
            for (n = Jc.return; n !== null; ) {
                var r = n;
                switch (Ca(r),
                r.tag) {
                case 1:
                    r = r.type.childContextTypes,
                    r != null && ta();
                    break;
                case 3:
                    _o(),
                    B(Zi),
                    B(Xi),
                    So();
                    break;
                case 5:
                    yo(r);
                    break;
                case 4:
                    _o();
                    break;
                case 13:
                    B(G);
                    break;
                case 19:
                    B(G);
                    break;
                case 10:
                    qa(r.type._context);
                    break;
                case 22:
                case 23:
                    Al()
                }
                n = n.return
            }
        if (qc = e,
        Jc = e = eu(e.current, null),
        Yc = Xc = t,
        Qc = 0,
        $c = null,
        nl = tl = el = 0,
        il = rl = null,
        Za !== null) {
            for (t = 0; t < Za.length; t++)
                if (n = Za[t],
                r = n.interleaved,
                r !== null) {
                    n.interleaved = null;
                    var i = r.next
                      , a = n.pending;
                    if (a !== null) {
                        var o = a.next;
                        a.next = i,
                        r.next = o
                    }
                    n.pending = r
                }
            Za = null
        }
        return e
    }
    function Ml(e, t) {
        do {
            var n = Jc;
            try {
                if (Ka(),
                Co.current = _s,
                ko) {
                    for (var i = Eo.memoizedState; i !== null; ) {
                        var a = i.queue;
                        a !== null && (a.pending = null),
                        i = i.next
                    }
                    ko = !1
                }
                if (To = 0,
                Oo = Do = Eo = null,
                Ao = !1,
                jo = 0,
                Gc.current = null,
                n === null || n.return === null) {
                    Qc = 1,
                    $c = t,
                    Jc = null;
                    break
                }
                a: {
                    var o = e
                      , s = n.return
                      , c = n
                      , l = t;
                    if (t = Yc,
                    c.flags |= 32768,
                    typeof l == `object` && l && typeof l.then == `function`) {
                        var u = l
                          , d = c
                          , f = d.tag;
                        if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                            var p = d.alternate;
                            p ? (d.updateQueue = p.updateQueue,
                            d.memoizedState = p.memoizedState,
                            d.lanes = p.lanes) : (d.updateQueue = null,
                            d.memoizedState = null)
                        }
                        var m = Fs(s);
                        if (m !== null) {
                            m.flags &= -257,
                            Is(m, s, c, o, t),
                            m.mode & 1 && Ps(o, u, t),
                            t = m,
                            l = u;
                            var h = t.updateQueue;
                            if (h === null) {
                                var g = new Set;
                                g.add(l),
                                t.updateQueue = g
                            } else
                                h.add(l);
                            break a
                        } else {
                            if (!(t & 1)) {
                                Ps(o, u, t),
                                Pl();
                                break a
                            }
                            l = Error(r(426))
                        }
                    } else if (U && c.mode & 1) {
                        var _ = Fs(s);
                        if (_ !== null) {
                            !(_.flags & 65536) && (_.flags |= 256),
                            Is(_, s, c, o, t),
                            Pa(Os(l, c));
                            break a
                        }
                    }
                    o = l = Os(l, c),
                    Qc !== 4 && (Qc = 2),
                    rl === null ? rl = [o] : rl.push(o),
                    o = s;
                    do {
                        switch (o.tag) {
                        case 3:
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var v = Ms(o, l, t);
                            so(o, v);
                            break a;
                        case 1:
                            c = l;
                            var y = o.type
                              , b = o.stateNode;
                            if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == `function` || b !== null && typeof b.componentDidCatch == `function` && (ul === null || !ul.has(b)))) {
                                o.flags |= 65536,
                                t &= -t,
                                o.lanes |= t;
                                var x = Ns(o, c, t);
                                so(o, x);
                                break a
                            }
                        }
                        o = o.return
                    } while (o !== null)
                }
                zl(n)
            } catch (e) {
                t = e,
                Jc === n && n !== null && (Jc = n = n.return);
                continue
            }
            break
        } while (1)
    }
    function Nl() {
        var e = Wc.current;
        return Wc.current = _s,
        e === null ? _s : e
    }
    function Pl() {
        (Qc === 0 || Qc === 3 || Qc === 2) && (Qc = 4),
        qc === null || !(el & 268435455) && !(tl & 268435455) || El(qc, Yc)
    }
    function Fl(e, t) {
        var n = q;
        q |= 2;
        var i = Nl();
        (qc !== e || Yc !== t) && (sl = null,
        jl(e, t));
        do
            try {
                Il();
                break
            } catch (t) {
                Ml(e, t)
            }
        while (1);
        if (Ka(),
        q = n,
        Wc.current = i,
        Jc !== null)
            throw Error(r(261));
        return qc = null,
        Yc = 0,
        Qc
    }
    function Il() {
        for (; Jc !== null; )
            Rl(Jc)
    }
    function Ll() {
        for (; Jc !== null && !_t(); )
            Rl(Jc)
    }
    function Rl(e) {
        var t = Yl(e.alternate, e, Xc);
        e.memoizedProps = e.pendingProps,
        t === null ? zl(e) : Jc = t,
        Gc.current = null
    }
    function zl(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return,
            t.flags & 32768) {
                if (n = mc(n, t),
                n !== null) {
                    n.flags &= 32767,
                    Jc = n;
                    return
                }
                if (e !== null)
                    e.flags |= 32768,
                    e.subtreeFlags = 0,
                    e.deletions = null;
                else {
                    Qc = 6,
                    Jc = null;
                    return
                }
            } else if (n = pc(n, t, Xc),
            n !== null) {
                Jc = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                Jc = t;
                return
            }
            Jc = t = e
        } while (t !== null);
        Qc === 0 && (Qc = 5)
    }
    function Bl(e, t, n) {
        var r = L
          , i = Kc.transition;
        try {
            Kc.transition = null,
            L = 1,
            Vl(e, t, n, r)
        } finally {
            Kc.transition = i,
            L = r
        }
        return null
    }
    function Vl(e, t, n, i) {
        do
            Hl();
        while (fl !== null);
        if (q & 6)
            throw Error(r(327));
        n = e.finishedWork;
        var a = e.finishedLanes;
        if (n === null)
            return null;
        if (e.finishedWork = null,
        e.finishedLanes = 0,
        n === e.current)
            throw Error(r(177));
        e.callbackNode = null,
        e.callbackPriority = 0;
        var o = n.lanes | n.childLanes;
        if (Ut(e, o),
        e === qc && (Jc = qc = null,
        Yc = 0),
        !(n.subtreeFlags & 2064) && !(n.flags & 2064) || dl || (dl = !0,
        Xl(Ct, function() {
            return Hl(),
            null
        })),
        o = (n.flags & 15990) != 0,
        n.subtreeFlags & 15990 || o) {
            o = Kc.transition,
            Kc.transition = null;
            var s = L;
            L = 1;
            var c = q;
            q |= 4,
            Gc.current = null,
            xc(e, n),
            Ic(n, e),
            zr(Ti),
            gn = !!wi,
            Ti = wi = null,
            e.current = n,
            Rc(n, e, a),
            vt(),
            q = c,
            L = s,
            Kc.transition = o
        } else
            e.current = n;
        if (dl && (dl = !1,
        fl = e,
        pl = a),
        o = e.pendingLanes,
        o === 0 && (ul = null),
        Ot(n.stateNode, i),
        xl(e, yt()),
        t !== null)
            for (i = e.onRecoverableError,
            n = 0; n < t.length; n++)
                a = t[n],
                i(a.value, {
                    componentStack: a.stack,
                    digest: a.digest
                });
        if (cl)
            throw cl = !1,
            e = ll,
            ll = null,
            e;
        return pl & 1 && e.tag !== 0 && Hl(),
        o = e.pendingLanes,
        o & 1 ? e === hl ? ml++ : (ml = 0,
        hl = e) : ml = 0,
        ua(),
        null
    }
    function Hl() {
        if (fl !== null) {
            var e = Gt(pl)
              , t = Kc.transition
              , n = L;
            try {
                if (Kc.transition = null,
                L = 16 > e ? 16 : e,
                fl === null)
                    var i = !1;
                else {
                    if (e = fl,
                    fl = null,
                    pl = 0,
                    q & 6)
                        throw Error(r(331));
                    var a = q;
                    for (q |= 4,
                    K = e.current; K !== null; ) {
                        var o = K
                          , s = o.child;
                        if (K.flags & 16) {
                            var c = o.deletions;
                            if (c !== null) {
                                for (var l = 0; l < c.length; l++) {
                                    var u = c[l];
                                    for (K = u; K !== null; ) {
                                        var d = K;
                                        switch (d.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Sc(8, d, o)
                                        }
                                        var f = d.child;
                                        if (f !== null)
                                            f.return = d,
                                            K = f;
                                        else
                                            for (; K !== null; ) {
                                                d = K;
                                                var p = d.sibling
                                                  , m = d.return;
                                                if (Tc(d),
                                                d === u) {
                                                    K = null;
                                                    break
                                                }
                                                if (p !== null) {
                                                    p.return = m,
                                                    K = p;
                                                    break
                                                }
                                                K = m
                                            }
                                    }
                                }
                                var h = o.alternate;
                                if (h !== null) {
                                    var g = h.child;
                                    if (g !== null) {
                                        h.child = null;
                                        do {
                                            var _ = g.sibling;
                                            g.sibling = null,
                                            g = _
                                        } while (g !== null)
                                    }
                                }
                                K = o
                            }
                        }
                        if (o.subtreeFlags & 2064 && s !== null)
                            s.return = o,
                            K = s;
                        else
                            b: for (; K !== null; ) {
                                if (o = K,
                                o.flags & 2048)
                                    switch (o.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Sc(9, o, o.return)
                                    }
                                var v = o.sibling;
                                if (v !== null) {
                                    v.return = o.return,
                                    K = v;
                                    break b
                                }
                                K = o.return
                            }
                    }
                    var y = e.current;
                    for (K = y; K !== null; ) {
                        s = K;
                        var b = s.child;
                        if (s.subtreeFlags & 2064 && b !== null)
                            b.return = s,
                            K = b;
                        else
                            b: for (s = y; K !== null; ) {
                                if (c = K,
                                c.flags & 2048)
                                    try {
                                        switch (c.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Cc(9, c)
                                        }
                                    } catch (e) {
                                        Wl(c, c.return, e)
                                    }
                                if (c === s) {
                                    K = null;
                                    break b
                                }
                                var x = c.sibling;
                                if (x !== null) {
                                    x.return = c.return,
                                    K = x;
                                    break b
                                }
                                K = c.return
                            }
                    }
                    if (q = a,
                    ua(),
                    Dt && typeof Dt.onPostCommitFiberRoot == `function`)
                        try {
                            Dt.onPostCommitFiberRoot(Et, e)
                        } catch {}
                    i = !0
                }
                return i
            } finally {
                L = n,
                Kc.transition = t
            }
        }
        return !1
    }
    function Ul(e, t, n) {
        t = Os(n, t),
        t = Ms(e, t, 1),
        e = ao(e, t, 1),
        t = vl(),
        e !== null && (Ht(e, 1, t),
        xl(e, t))
    }
    function Wl(e, t, n) {
        if (e.tag === 3)
            Ul(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    Ul(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var r = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (ul === null || !ul.has(r))) {
                        e = Os(n, e),
                        e = Ns(t, e, 1),
                        t = ao(t, e, 1),
                        e = vl(),
                        t !== null && (Ht(t, 1, e),
                        xl(t, e));
                        break
                    }
                }
                t = t.return
            }
    }
    function Gl(e, t, n) {
        var r = e.pingCache;
        r !== null && r.delete(t),
        t = vl(),
        e.pingedLanes |= e.suspendedLanes & n,
        qc === e && (Yc & n) === n && (Qc === 4 || Qc === 3 && (Yc & 130023424) === Yc && 500 > yt() - al ? jl(e, 0) : nl |= n),
        xl(e, t)
    }
    function Kl(e, t) {
        t === 0 && (e.mode & 1 ? (t = Pt,
        Pt <<= 1,
        !(Pt & 130023424) && (Pt = 4194304)) : t = 1);
        var n = vl();
        e = eo(e, t),
        e !== null && (Ht(e, t, n),
        xl(e, n))
    }
    function ql(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        Kl(e, n)
    }
    function Jl(e, t) {
        var n = 0;
        switch (e.tag) {
        case 13:
            var i = e.stateNode
              , a = e.memoizedState;
            a !== null && (n = a.retryLane);
            break;
        case 19:
            i = e.stateNode;
            break;
        default:
            throw Error(r(314))
        }
        i !== null && i.delete(t),
        Kl(e, n)
    }
    var Yl = function(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps || Zi.current)
                Rs = !0;
            else {
                if ((e.lanes & n) === 0 && !(t.flags & 128))
                    return Rs = !1,
                    sc(e, t, n);
                Rs = !!(e.flags & 131072)
            }
        else
            Rs = !1,
            U && t.flags & 1048576 && xa(t, ma, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 2:
            var i = t.type;
            ac(e, t),
            e = t.pendingProps;
            var a = $i(t, Xi.current);
            Ya(t, n),
            a = Fo(null, t, i, e, a, n);
            var o = Io();
            return t.flags |= 1,
            typeof a == `object` && a && typeof a.render == `function` && a.$$typeof === void 0 ? (t.tag = 1,
            t.memoizedState = null,
            t.updateQueue = null,
            ea(i) ? (o = !0,
            ia(t)) : o = !1,
            t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null,
            no(t),
            a.updater = Cs,
            t.stateNode = a,
            a._reactInternals = t,
            Ds(t, i, e, n),
            t = qs(null, t, i, !0, o, n)) : (t.tag = 0,
            U && o && Sa(t),
            zs(null, t, a, n),
            t = t.child),
            t;
        case 16:
            i = t.elementType;
            a: {
                switch (ac(e, t),
                e = t.pendingProps,
                a = i._init,
                i = a(i._payload),
                t.type = i,
                a = t.tag = $l(i),
                e = xs(i, e),
                a) {
                case 0:
                    t = Gs(null, t, i, e, n);
                    break a;
                case 1:
                    t = Ks(null, t, i, e, n);
                    break a;
                case 11:
                    t = Bs(null, t, i, e, n);
                    break a;
                case 14:
                    t = Vs(null, t, i, xs(i.type, e), n);
                    break a
                }
                throw Error(r(306, i, ``))
            }
            return t;
        case 0:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : xs(i, a),
            Gs(e, t, i, a, n);
        case 1:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : xs(i, a),
            Ks(e, t, i, a, n);
        case 3:
            a: {
                if (Js(t),
                e === null)
                    throw Error(r(387));
                i = t.pendingProps,
                o = t.memoizedState,
                a = o.element,
                ro(e, t),
                co(t, i, null, n);
                var s = t.memoizedState;
                if (i = s.element,
                o.isDehydrated)
                    if (o = {
                        element: i,
                        isDehydrated: !1,
                        cache: s.cache,
                        pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                        transitions: s.transitions
                    },
                    t.updateQueue.baseState = o,
                    t.memoizedState = o,
                    t.flags & 256) {
                        a = Os(Error(r(423)), t),
                        t = Ys(e, t, i, n, a);
                        break a
                    } else if (i !== a) {
                        a = Os(Error(r(424)), t),
                        t = Ys(e, t, i, n, a);
                        break a
                    } else
                        for (Ta = Ni(t.stateNode.containerInfo.firstChild),
                        wa = t,
                        U = !0,
                        Ea = null,
                        n = Va(t, null, i, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (Na(),
                    i === a) {
                        t = oc(e, t, n);
                        break a
                    }
                    zs(e, t, i, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return vo(t),
            e === null && W(t),
            i = t.type,
            a = t.pendingProps,
            o = e === null ? null : e.memoizedProps,
            s = a.children,
            Ei(i, a) ? s = null : o !== null && Ei(i, o) && (t.flags |= 32),
            Ws(e, t),
            zs(e, t, s, n),
            t.child;
        case 6:
            return e === null && W(t),
            null;
        case 13:
            return Qs(e, t, n);
        case 4:
            return go(t, t.stateNode.containerInfo),
            i = t.pendingProps,
            e === null ? t.child = Ba(t, null, i, n) : zs(e, t, i, n),
            t.child;
        case 11:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : xs(i, a),
            Bs(e, t, i, a, n);
        case 7:
            return zs(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return zs(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return zs(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            a: {
                if (i = t.type._context,
                a = t.pendingProps,
                o = t.memoizedProps,
                s = a.value,
                V(Ha, i._currentValue),
                i._currentValue = s,
                o !== null)
                    if (Mr(o.value, s)) {
                        if (o.children === a.children && !Zi.current) {
                            t = oc(e, t, n);
                            break a
                        }
                    } else
                        for (o = t.child,
                        o !== null && (o.return = t); o !== null; ) {
                            var c = o.dependencies;
                            if (c !== null) {
                                s = o.child;
                                for (var l = c.firstContext; l !== null; ) {
                                    if (l.context === i) {
                                        if (o.tag === 1) {
                                            l = io(-1, n & -n),
                                            l.tag = 2;
                                            var u = o.updateQueue;
                                            if (u !== null) {
                                                u = u.shared;
                                                var d = u.pending;
                                                d === null ? l.next = l : (l.next = d.next,
                                                d.next = l),
                                                u.pending = l
                                            }
                                        }
                                        o.lanes |= n,
                                        l = o.alternate,
                                        l !== null && (l.lanes |= n),
                                        Ja(o.return, n, t),
                                        c.lanes |= n;
                                        break
                                    }
                                    l = l.next
                                }
                            } else if (o.tag === 10)
                                s = o.type === t.type ? null : o.child;
                            else if (o.tag === 18) {
                                if (s = o.return,
                                s === null)
                                    throw Error(r(341));
                                s.lanes |= n,
                                c = s.alternate,
                                c !== null && (c.lanes |= n),
                                Ja(s, n, t),
                                s = o.sibling
                            } else
                                s = o.child;
                            if (s !== null)
                                s.return = o;
                            else
                                for (s = o; s !== null; ) {
                                    if (s === t) {
                                        s = null;
                                        break
                                    }
                                    if (o = s.sibling,
                                    o !== null) {
                                        o.return = s.return,
                                        s = o;
                                        break
                                    }
                                    s = s.return
                                }
                            o = s
                        }
                zs(e, t, a.children, n),
                t = t.child
            }
            return t;
        case 9:
            return a = t.type,
            i = t.pendingProps.children,
            Ya(t, n),
            a = Xa(a),
            i = i(a),
            t.flags |= 1,
            zs(e, t, i, n),
            t.child;
        case 14:
            return i = t.type,
            a = xs(i, t.pendingProps),
            a = xs(i.type, a),
            Vs(e, t, i, a, n);
        case 15:
            return Hs(e, t, t.type, t.pendingProps, n);
        case 17:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : xs(i, a),
            ac(e, t),
            t.tag = 1,
            ea(i) ? (e = !0,
            ia(t)) : e = !1,
            Ya(t, n),
            Ts(t, i, a),
            Ds(t, i, a, n),
            qs(null, t, i, !0, e, n);
        case 19:
            return ic(e, t, n);
        case 22:
            return Us(e, t, n)
        }
        throw Error(r(156, t.tag))
    };
    function Xl(e, t) {
        return ht(e, t)
    }
    function Zl(e, t, n, r) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = r,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Ql(e, t, n, r) {
        return new Zl(e,t,n,r)
    }
    function J(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function $l(e) {
        if (typeof e == `function`)
            return +!!J(e);
        if (e != null) {
            if (e = e.$$typeof,
            e === j)
                return 11;
            if (e === N)
                return 14
        }
        return 2
    }
    function eu(e, t) {
        var n = e.alternate;
        return n === null ? (n = Ql(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 14680064,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n
    }
    function tu(e, t, n, i, a, o) {
        var s = 2;
        if (i = e,
        typeof e == `function`)
            J(e) && (s = 1);
        else if (typeof e == `string`)
            s = 5;
        else
            a: switch (e) {
            case E:
                return nu(n.children, a, o, t);
            case D:
                s = 8,
                a |= 8;
                break;
            case O:
                return e = Ql(12, n, t, a | 2),
                e.elementType = O,
                e.lanes = o,
                e;
            case M:
                return e = Ql(13, n, t, a),
                e.elementType = M,
                e.lanes = o,
                e;
            case ee:
                return e = Ql(19, n, t, a),
                e.elementType = ee,
                e.lanes = o,
                e;
            case ne:
                return ru(n, a, o, t);
            default:
                if (typeof e == `object` && e)
                    switch (e.$$typeof) {
                    case k:
                        s = 10;
                        break a;
                    case A:
                        s = 9;
                        break a;
                    case j:
                        s = 11;
                        break a;
                    case N:
                        s = 14;
                        break a;
                    case te:
                        s = 16,
                        i = null;
                        break a
                    }
                throw Error(r(130, e == null ? e : typeof e, ``))
            }
        return t = Ql(s, n, t, a),
        t.elementType = e,
        t.type = i,
        t.lanes = o,
        t
    }
    function nu(e, t, n, r) {
        return e = Ql(7, e, r, t),
        e.lanes = n,
        e
    }
    function ru(e, t, n, r) {
        return e = Ql(22, e, r, t),
        e.elementType = ne,
        e.lanes = n,
        e.stateNode = {
            isHidden: !1
        },
        e
    }
    function iu(e, t, n) {
        return e = Ql(6, e, null, t),
        e.lanes = n,
        e
    }
    function au(e, t, n) {
        return t = Ql(4, e.children === null ? [] : e.children, e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    function ou(e, t, n, r, i) {
        this.tag = t,
        this.containerInfo = e,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = Vt(0),
        this.expirationTimes = Vt(-1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Vt(0),
        this.identifierPrefix = r,
        this.onRecoverableError = i,
        this.mutableSourceEagerHydrationData = null
    }
    function su(e, t, n, r, i, a, o, s, c) {
        return e = new ou(e,t,n,s,c),
        t === 1 ? (t = 1,
        !0 === a && (t |= 8)) : t = 0,
        a = Ql(3, null, null, t),
        e.current = a,
        a.stateNode = e,
        a.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        },
        no(a),
        e
    }
    function cu(e, t, n) {
        var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: T,
            key: r == null ? null : `` + r,
            children: e,
            containerInfo: t,
            implementation: n
        }
    }
    function lu(e) {
        if (!e)
            return Yi;
        e = e._reactInternals;
        a: {
            if (lt(e) !== e || e.tag !== 1)
                throw Error(r(170));
            var t = e;
            do {
                switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break a;
                case 1:
                    if (ea(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break a
                    }
                }
                t = t.return
            } while (t !== null);
            throw Error(r(171))
        }
        if (e.tag === 1) {
            var n = e.type;
            if (ea(n))
                return ra(e, n, t)
        }
        return t
    }
    function uu(e, t, n, r, i, a, o, s, c) {
        return e = su(n, r, !0, e, i, a, o, s, c),
        e.context = lu(null),
        n = e.current,
        r = vl(),
        i = yl(n),
        a = io(r, i),
        a.callback = t ?? null,
        ao(n, a, i),
        e.current.lanes = i,
        Ht(e, i, r),
        xl(e, r),
        e
    }
    function du(e, t, n, r) {
        var i = t.current
          , a = vl()
          , o = yl(i);
        return n = lu(n),
        t.context === null ? t.context = n : t.pendingContext = n,
        t = io(a, o),
        t.payload = {
            element: e
        },
        r = r === void 0 ? null : r,
        r !== null && (t.callback = r),
        e = ao(i, t, o),
        e !== null && (bl(e, i, o, a),
        oo(e, i, o)),
        o
    }
    function fu(e) {
        if (e = e.current,
        !e.child)
            return null;
        switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
        }
    }
    function pu(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function mu(e, t) {
        pu(e, t),
        (e = e.alternate) && pu(e, t)
    }
    function hu() {
        return null
    }
    var gu = typeof reportError == `function` ? reportError : function(e) {
        console.error(e)
    }
    ;
    function _u(e) {
        this._internalRoot = e
    }
    vu.prototype.render = _u.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(r(409));
        du(e, t, null, null)
    }
    ,
    vu.prototype.unmount = _u.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            kl(function() {
                du(null, e, null, null)
            }),
            t[Ri] = null
        }
    }
    ;
    function vu(e) {
        this._internalRoot = e
    }
    vu.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Yt();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < rn.length && t !== 0 && t < rn[n].priority; n++)
                ;
            rn.splice(n, 0, e),
            n === 0 && ln(e)
        }
    }
    ;
    function Y(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function yu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== ` react-mount-point-unstable `))
    }
    function X() {}
    function bu(e, t, n, r, i) {
        if (i) {
            if (typeof r == `function`) {
                var a = r;
                r = function() {
                    var e = fu(o);
                    a.call(e)
                }
            }
            var o = uu(t, r, e, 0, null, !1, !1, ``, X);
            return e._reactRootContainer = o,
            e[Ri] = o.current,
            fi(e.nodeType === 8 ? e.parentNode : e),
            kl(),
            o
        }
        for (; i = e.lastChild; )
            e.removeChild(i);
        if (typeof r == `function`) {
            var s = r;
            r = function() {
                var e = fu(c);
                s.call(e)
            }
        }
        var c = su(e, 0, !1, null, null, !1, !1, ``, X);
        return e._reactRootContainer = c,
        e[Ri] = c.current,
        fi(e.nodeType === 8 ? e.parentNode : e),
        kl(function() {
            du(t, c, n, r)
        }),
        c
    }
    function xu(e, t, n, r, i) {
        var a = n._reactRootContainer;
        if (a) {
            var o = a;
            if (typeof i == `function`) {
                var s = i;
                i = function() {
                    var e = fu(o);
                    s.call(e)
                }
            }
            du(t, o, e, i)
        } else
            o = bu(n, t, e, i, r);
        return fu(o)
    }
    Kt = function(e) {
        switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = Ft(t.pendingLanes);
                n !== 0 && (Wt(t, n | 1),
                xl(t, yt()),
                !(q & 6) && (ol = yt() + 500,
                ua()))
            }
            break;
        case 13:
            kl(function() {
                var t = eo(e, 1);
                t !== null && bl(t, e, 1, vl())
            }),
            mu(e, 1)
        }
    }
    ,
    qt = function(e) {
        if (e.tag === 13) {
            var t = eo(e, 134217728);
            t !== null && bl(t, e, 134217728, vl()),
            mu(e, 134217728)
        }
    }
    ,
    Jt = function(e) {
        if (e.tag === 13) {
            var t = yl(e)
              , n = eo(e, t);
            n !== null && bl(n, e, t, vl()),
            mu(e, t)
        }
    }
    ,
    Yt = function() {
        return L
    }
    ,
    Xt = function(e, t) {
        var n = L;
        try {
            return L = e,
            t()
        } finally {
            L = n
        }
    }
    ,
    He = function(e, t, n) {
        switch (t) {
        case `input`:
            if (be(e, n),
            t = n.name,
            n.type === `radio` && t != null) {
                for (n = e; n.parentNode; )
                    n = n.parentNode;
                for (n = n.querySelectorAll(`input[name=` + JSON.stringify(`` + t) + `][type="radio"]`),
                t = 0; t < n.length; t++) {
                    var i = n[t];
                    if (i !== e && i.form === e.form) {
                        var a = Gi(i);
                        if (!a)
                            throw Error(r(90));
                        he(i),
                        be(i, a)
                    }
                }
            }
            break;
        case `textarea`:
            De(e, n);
            break;
        case `select`:
            t = n.value,
            t != null && we(e, !!n.multiple, t, !1)
        }
    }
    ,
    Je = Ol,
    Ye = kl;
    var Su = {
        usingClientEntryPoint: !1,
        Events: [Ui, Wi, Gi, Ke, qe, Ol]
    }
      , Cu = {
        findFiberByHostInstance: Hi,
        bundleType: 0,
        version: `18.3.1`,
        rendererPackageName: `react-dom`
    }
      , wu = {
        bundleType: Cu.bundleType,
        version: Cu.version,
        rendererPackageName: Cu.rendererPackageName,
        rendererConfig: Cu.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: C.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = pt(e),
            e === null ? null : e.stateNode
        },
        findFiberByHostInstance: Cu.findFiberByHostInstance || hu,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: `18.3.1-next-f1338f8080-20240426`
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
        var Tu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Tu.isDisabled && Tu.supportsFiber)
            try {
                Et = Tu.inject(wu),
                Dt = Tu
            } catch {}
    }
    e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Su,
    e.createPortal = function(e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Y(t))
            throw Error(r(200));
        return cu(e, t, null, n)
    }
    ,
    e.createRoot = function(e, t) {
        if (!Y(e))
            throw Error(r(299));
        var n = !1
          , i = ``
          , a = gu;
        return t != null && (!0 === t.unstable_strictMode && (n = !0),
        t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
        t.onRecoverableError !== void 0 && (a = t.onRecoverableError)),
        t = su(e, 1, !1, null, null, n, !1, i, a),
        e[Ri] = t.current,
        fi(e.nodeType === 8 ? e.parentNode : e),
        new _u(t)
    }
    ,
    e.findDOMNode = function(e) {
        if (e == null)
            return null;
        if (e.nodeType === 1)
            return e;
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == `function` ? Error(r(188)) : (e = Object.keys(e).join(`,`),
            Error(r(268, e)));
        return e = pt(t),
        e = e === null ? null : e.stateNode,
        e
    }
    ,
    e.flushSync = function(e) {
        return kl(e)
    }
    ,
    e.hydrate = function(e, t, n) {
        if (!yu(t))
            throw Error(r(200));
        return xu(null, e, t, !0, n)
    }
    ,
    e.hydrateRoot = function(e, t, n) {
        if (!Y(e))
            throw Error(r(405));
        var i = n != null && n.hydratedSources || null
          , a = !1
          , o = ``
          , s = gu;
        if (n != null && (!0 === n.unstable_strictMode && (a = !0),
        n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
        t = uu(t, null, e, 1, n ?? null, a, !1, o, s),
        e[Ri] = t.current,
        fi(e),
        i)
            for (e = 0; e < i.length; e++)
                n = i[e],
                a = n._getVersion,
                a = a(n._source),
                t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(n, a);
        return new vu(t)
    }
    ,
    e.render = function(e, t, n) {
        if (!yu(t))
            throw Error(r(200));
        return xu(null, e, t, !1, n)
    }
    ,
    e.unmountComponentAtNode = function(e) {
        if (!yu(e))
            throw Error(r(40));
        return e._reactRootContainer ? (kl(function() {
            xu(null, null, e, !1, function() {
                e._reactRootContainer = null,
                e[Ri] = null
            })
        }),
        !0) : !1
    }
    ,
    e.unstable_batchedUpdates = Ol,
    e.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
        if (!yu(n))
            throw Error(r(200));
        if (e == null || e._reactInternals === void 0)
            throw Error(r(38));
        return xu(e, t, n, !1, i)
    }
    ,
    e.version = `18.3.1-next-f1338f8080-20240426`
}
))
  , _ = s(( (e, t) => {
    function n() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
            } catch (e) {
                console.error(e)
            }
    }
    n(),
    t.exports = g()
}
))
  , v = s((e => {
    var t = _();
    e.createRoot = t.createRoot,
    e.hydrateRoot = t.hydrateRoot
}
))
  , y = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()
  , b = (...e) => e.filter( (e, t, n) => !!e && n.indexOf(e) === t).join(` `)
  , x = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`
}
  , S = u(p())
  , C = (0,
S.forwardRef)( ({color: e=`currentColor`, size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: i=``, children: a, iconNode: o, ...s}, c) => (0,
S.createElement)(`svg`, {
    ref: c,
    ...x,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: b(`lucide`, i),
    ...s
}, [...o.map( ([e,t]) => (0,
S.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]))
  , w = (e, t) => {
    let n = (0,
    S.forwardRef)( ({className: n, ...r}, i) => (0,
    S.createElement)(C, {
        ref: i,
        iconNode: t,
        className: b(`lucide-${y(e)}`, n),
        ...r
    }));
    return n.displayName = `${e}`,
    n
}
  , T = w(`AlignLeft`, [[`line`, {
    x1: `21`,
    x2: `3`,
    y1: `6`,
    y2: `6`,
    key: `1fp77t`
}], [`line`, {
    x1: `15`,
    x2: `3`,
    y1: `12`,
    y2: `12`,
    key: `v6grx8`
}], [`line`, {
    x1: `17`,
    x2: `3`,
    y1: `18`,
    y2: `18`,
    key: `1awlsn`
}]])
  , E = w(`ArrowLeft`, [[`path`, {
    d: `m12 19-7-7 7-7`,
    key: `1l729n`
}], [`path`, {
    d: `M19 12H5`,
    key: `x3x0zl`
}]])
  , D = w(`ArrowRight`, [[`path`, {
    d: `M5 12h14`,
    key: `1ays0h`
}], [`path`, {
    d: `m12 5 7 7-7 7`,
    key: `xquz4c`
}]])
  , O = w(`AtSign`, [[`circle`, {
    cx: `12`,
    cy: `12`,
    r: `4`,
    key: `4exip2`
}], [`path`, {
    d: `M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8`,
    key: `7n84p3`
}]])
  , k = w(`Briefcase`, [[`path`, {
    d: `M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,
    key: `jecpp`
}], [`rect`, {
    width: `20`,
    height: `14`,
    x: `2`,
    y: `6`,
    rx: `2`,
    key: `i6l2r4`
}]])
  , A = w(`Database`, [[`ellipse`, {
    cx: `12`,
    cy: `5`,
    rx: `9`,
    ry: `3`,
    key: `msslwz`
}], [`path`, {
    d: `M3 5V19A9 3 0 0 0 21 19V5`,
    key: `1wlel7`
}], [`path`, {
    d: `M3 12A9 3 0 0 0 21 12`,
    key: `mv7ke4`
}]])
  , j = w(`Download`, [[`path`, {
    d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,
    key: `ih7n3h`
}], [`polyline`, {
    points: `7 10 12 15 17 10`,
    key: `2ggqvy`
}], [`line`, {
    x1: `12`,
    x2: `12`,
    y1: `15`,
    y2: `3`,
    key: `1vk2je`
}]])
  , M = w(`Github`, [[`path`, {
    d: `M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`,
    key: `tonef`
}], [`path`, {
    d: `M9 18c-4.51 2-5-2-7-2`,
    key: `9comsn`
}]])
  , ee = w(`Instagram`, [[`rect`, {
    width: `20`,
    height: `20`,
    x: `2`,
    y: `2`,
    rx: `5`,
    ry: `5`,
    key: `2e1cvw`
}], [`path`, {
    d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,
    key: `9exkf1`
}], [`line`, {
    x1: `17.5`,
    x2: `17.51`,
    y1: `6.5`,
    y2: `6.5`,
    key: `r4j83e`
}]])
  , N = w(`Linkedin`, [[`path`, {
    d: `M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`,
    key: `c2jq9f`
}], [`rect`, {
    width: `4`,
    height: `12`,
    x: `2`,
    y: `9`,
    key: `mk3on5`
}], [`circle`, {
    cx: `4`,
    cy: `4`,
    r: `2`,
    key: `bt5ra8`
}]])
  , te = w(`Mail`, [[`rect`, {
    width: `20`,
    height: `16`,
    x: `2`,
    y: `4`,
    rx: `2`,
    key: `18n3k1`
}], [`path`, {
    d: `m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`,
    key: `1ocrg3`
}]])
  , ne = w(`MessageSquare`, [[`path`, {
    d: `M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`,
    key: `1lielz`
}]])
  , re = w(`Shield`, [[`path`, {
    d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
    key: `oel41y`
}]])
  , ie = w(`Terminal`, [[`polyline`, {
    points: `4 17 10 11 4 5`,
    key: `akl6gq`
}], [`line`, {
    x1: `12`,
    x2: `20`,
    y1: `19`,
    y2: `19`,
    key: `q2wloq`
}]])
  , P = w(`TriangleAlert`, [[`path`, {
    d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
    key: `wmoenq`
}], [`path`, {
    d: `M12 9v4`,
    key: `juzpu7`
}], [`path`, {
    d: `M12 17h.01`,
    key: `p32p05`
}]])
  , ae = w(`User`, [[`path`, {
    d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,
    key: `975kel`
}], [`circle`, {
    cx: `12`,
    cy: `7`,
    r: `4`,
    key: `17ys0d`
}]])
  , oe = w(`X`, [[`path`, {
    d: `M18 6 6 18`,
    key: `1bl5f8`
}], [`path`, {
    d: `m6 6 12 12`,
    key: `d8bk6v`
}]])
  , se = w(`Zap`, [[`path`, {
    d: `M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`,
    key: `1xq2db`
}]])
  , ce = s((e => {
    var t = p()
      , n = Symbol.for(`react.element`)
      , r = Symbol.for(`react.fragment`)
      , i = Object.prototype.hasOwnProperty
      , a = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
      , o = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function s(e, t, r) {
        var s, c = {}, l = null, u = null;
        for (s in r !== void 0 && (l = `` + r),
        t.key !== void 0 && (l = `` + t.key),
        t.ref !== void 0 && (u = t.ref),
        t)
            i.call(t, s) && !o.hasOwnProperty(s) && (c[s] = t[s]);
        if (e && e.defaultProps)
            for (s in t = e.defaultProps,
            t)
                c[s] === void 0 && (c[s] = t[s]);
        return {
            $$typeof: n,
            type: e,
            key: l,
            ref: u,
            props: c,
            _owner: a.current
        }
    }
    e.Fragment = r,
    e.jsx = s,
    e.jsxs = s
}
))
  , le = s(( (e, t) => {
    t.exports = ce()
}
))
  , ue = u(v(), 1)
  , F = le()
  , de = {
    profile: {
        title: `Home`,
        num: `/01`
    },
    projects: {
        title: `Projects`,
        num: `/02`
    },
    experience: {
        title: `Experience`,
        num: `/03`
    },
    contact: {
        title: `Contact`,
        num: `/04`
    }
}
  , fe = ({activeTab: e=`profile`, onMenuToggle: t}) => {
    let[n,r] = (0,
    S.useState)(new Date);
    (0,
    S.useEffect)( () => {
        let e = setInterval( () => r(new Date), 1e3);
        return () => clearInterval(e)
    }
    , []);
    let i = e => `${e.getFullYear()}.${String(e.getMonth() + 1).padStart(2, `0`)}.${String(e.getDate()).padStart(2, `0`)} | ${String(e.getHours()).padStart(2, `0`)}:${String(e.getMinutes()).padStart(2, `0`)}`
      , a = de[e] || de.profile;
    return (0,
    F.jsxs)(`header`, {
        className: `fixed top-5 left-5 right-5 h-16 lg:h-20 px-4 lg:px-8 flex justify-between items-center z-[130] transition-all duration-500 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden`,
        children: [(0,
        F.jsx)(`div`, {
            className: `absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[var(--theme-accent)]/20 to-transparent`
        }), (0,
        F.jsx)(`div`, {
            className: `flex items-center gap-4`,
            children: (0,
            F.jsx)(`div`, {
                className: `flex flex-col gap-0.5`,
                children: (0,
                F.jsxs)(`div`, {
                    className: `flex items-baseline gap-4`,
                    children: [(0,
                    F.jsx)(`span`, {
                        className: `text-[var(--theme-accent)] font-mono text-lg font-bold tracking-tighter`,
                        children: a.num
                    }), (0,
                    F.jsx)(`h1`, {
                        className: `text-2xl md:text-3xl font-semibold tracking-widest text-tier-1 uppercase truncate max-w-[200px] md:max-w-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:relative lg:left-auto lg:top-auto lg:translate-x-0 lg:translate-y-0`,
                        children: a.title
                    })]
                })
            })
        }), (0,
        F.jsxs)(`div`, {
            className: `flex items-center gap-4 lg:gap-8`,
            children: [(0,
            F.jsxs)(`a`, {
                href: `mailto:vineetsahoo3@gmail.com`,
                className: `hidden md:flex items-center gap-3 px-4 py-2.5 border-2 border-[var(--theme-accent)] bg-[var(--theme-accent)]/10 hover:bg-[var(--theme-accent)] text-[var(--theme-accent)] hover:text-black transition-all rounded-lg font-mono text-[0.65rem] tracking-[0.2em] uppercase font-bold shadow-[0_0_15px_rgba(var(--theme-accent-rgb),0.15)]`,
                children: [(0,
                F.jsx)(te, {
                    size: 14,
                    strokeWidth: 2.5
                }), (0,
                F.jsx)(`span`, {
                    children: `LETS_CONNECT`
                })]
            }), (0,
            F.jsx)(`div`, {
                className: `hidden lg:flex items-center gap-8`,
                children: (0,
                F.jsxs)(`div`, {
                    className: `flex flex-col items-end gap-1`,
                    children: [(0,
                    F.jsx)(`span`, {
                        className: `text-[0.55rem] text-tier-3 font-mono tracking-widest uppercase truncate max-w-[200px]`,
                        children: `BHUBANESWAR, OD // LOCAL_TIME`
                    }), (0,
                    F.jsx)(`span`, {
                        className: `text-xs font-mono text-tier-2 tabular-nums`,
                        children: i(n)
                    })]
                })
            })]
        })]
    })
}
  , pe = (0,
S.createContext)({});
function me(e) {
    let t = (0,
    S.useRef)(null);
    return t.current === null && (t.current = e()),
    t.current
}
var he = (0,
S.createContext)(null)
  , ge = (0,
S.createContext)({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: `never`
})
  , _e = class extends S.Component {
    getSnapshotBeforeUpdate(e) {
        let t = this.props.childRef.current;
        if (t && e.isPresent && !this.props.isPresent) {
            let e = this.props.sizeRef.current;
            e.height = t.offsetHeight || 0,
            e.width = t.offsetWidth || 0,
            e.top = t.offsetTop,
            e.left = t.offsetLeft
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}
;
function ve({children: e, isPresent: t}) {
    let n = (0,
    S.useId)()
      , r = (0,
    S.useRef)(null)
      , i = (0,
    S.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0
    })
      , {nonce: a} = (0,
    S.useContext)(ge);
    return (0,
    S.useInsertionEffect)( () => {
        let {width: e, height: o, top: s, left: c} = i.current;
        if (t || !r.current || !e || !o)
            return;
        r.current.dataset.motionPopId = n;
        let l = document.createElement(`style`);
        return a && (l.nonce = a),
        document.head.appendChild(l),
        l.sheet && l.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${o}px !important;
            top: ${s}px !important;
            left: ${c}px !important;
          }
        `),
        () => {
            document.head.removeChild(l)
        }
    }
    , [t]),
    (0,
    F.jsx)(_e, {
        isPresent: t,
        childRef: r,
        sizeRef: i,
        children: S.cloneElement(e, {
            ref: r
        })
    })
}
var ye = ({children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o}) => {
    let s = me(be)
      , c = (0,
    S.useId)()
      , l = (0,
    S.useCallback)(e => {
        s.set(e, !0);
        for (let e of s.values())
            if (!e)
                return;
        r && r()
    }
    , [s, r])
      , u = (0,
    S.useMemo)( () => ({
        id: c,
        initial: t,
        isPresent: n,
        custom: i,
        onExitComplete: l,
        register: e => (s.set(e, !1),
        () => s.delete(e))
    }), a ? [Math.random(), l] : [n, l]);
    return (0,
    S.useMemo)( () => {
        s.forEach( (e, t) => s.set(t, !1))
    }
    , [n]),
    S.useEffect( () => {
        !n && !s.size && r && r()
    }
    , [n]),
    o === `popLayout` && (e = (0,
    F.jsx)(ve, {
        isPresent: n,
        children: e
    })),
    (0,
    F.jsx)(he.Provider, {
        value: u,
        children: e
    })
}
;
function be() {
    return new Map
}
function xe(e=!0) {
    let t = (0,
    S.useContext)(he);
    if (t === null)
        return [!0, null];
    let {isPresent: n, onExitComplete: r, register: i} = t
      , a = (0,
    S.useId)();
    (0,
    S.useEffect)( () => {
        e && i(a)
    }
    , [e]);
    let o = (0,
    S.useCallback)( () => e && r && r(a), [a, r, e]);
    return !n && r ? [!1, o] : [!0]
}
var Se = e => e.key || ``;
function Ce(e) {
    let t = [];
    return S.Children.forEach(e, e => {
        (0,
        S.isValidElement)(e) && t.push(e)
    }
    ),
    t
}
var we = typeof window < `u`
  , Te = we ? S.useLayoutEffect : S.useEffect
  , Ee = ({children: e, custom: t, initial: n=!0, onExitComplete: r, presenceAffectsLayout: i=!0, mode: a=`sync`, propagate: o=!1}) => {
    let[s,c] = xe(o)
      , l = (0,
    S.useMemo)( () => Ce(e), [e])
      , u = o && !s ? [] : l.map(Se)
      , d = (0,
    S.useRef)(!0)
      , f = (0,
    S.useRef)(l)
      , p = me( () => new Map)
      , [m,h] = (0,
    S.useState)(l)
      , [g,_] = (0,
    S.useState)(l);
    Te( () => {
        d.current = !1,
        f.current = l;
        for (let e = 0; e < g.length; e++) {
            let t = Se(g[e]);
            u.includes(t) ? p.delete(t) : p.get(t) !== !0 && p.set(t, !1)
        }
    }
    , [g, u.length, u.join(`-`)]);
    let v = [];
    if (l !== m) {
        let e = [...l];
        for (let t = 0; t < g.length; t++) {
            let n = g[t]
              , r = Se(n);
            u.includes(r) || (e.splice(t, 0, n),
            v.push(n))
        }
        a === `wait` && v.length && (e = v),
        _(Ce(e)),
        h(l);
        return
    }
    let {forceRender: y} = (0,
    S.useContext)(pe);
    return (0,
    F.jsx)(F.Fragment, {
        children: g.map(e => {
            let m = Se(e)
              , h = o && !s ? !1 : l === g || u.includes(m);
            return (0,
            F.jsx)(ye, {
                isPresent: h,
                initial: !d.current || n ? void 0 : !1,
                custom: h ? void 0 : t,
                presenceAffectsLayout: i,
                mode: a,
                onExitComplete: h ? void 0 : () => {
                    if (p.has(m))
                        p.set(m, !0);
                    else
                        return;
                    let e = !0;
                    p.forEach(t => {
                        t || (e = !1)
                    }
                    ),
                    e && (y?.(),
                    _(f.current),
                    o && c?.(),
                    r && r())
                }
                ,
                children: e
            }, m)
        }
        )
    })
}
  , De = e => e
  , Oe = De
  , ke = De;
function Ae(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
var je = (e, t, n) => {
    let r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , Me = e => e * 1e3
  , Ne = e => e / 1e3
  , Pe = {
    skipAnimations: !1,
    useManualTiming: !1
};
function Fe(e) {
    let t = new Set
      , n = new Set
      , r = !1
      , i = !1
      , a = new WeakSet
      , o = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };
    function s(t) {
        a.has(t) && (c.schedule(t),
        e()),
        t(o)
    }
    let c = {
        schedule: (e, i=!1, o=!1) => {
            let s = o && r ? t : n;
            return i && a.add(e),
            s.has(e) || s.add(e),
            e
        }
        ,
        cancel: e => {
            n.delete(e),
            a.delete(e)
        }
        ,
        process: e => {
            if (o = e,
            r) {
                i = !0;
                return
            }
            r = !0,
            [t,n] = [n, t],
            t.forEach(s),
            t.clear(),
            r = !1,
            i && (i = !1,
            c.process(e))
        }
    };
    return c
}
var Ie = [`read`, `resolveKeyframes`, `update`, `preRender`, `render`, `postRender`]
  , Le = 40;
function Re(e, t) {
    let n = !1
      , r = !0
      , i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , a = () => n = !0
      , o = Ie.reduce( (e, t) => (e[t] = Fe(a),
    e), {})
      , {read: s, resolveKeyframes: c, update: l, preRender: u, render: d, postRender: f} = o
      , p = () => {
        let a = Pe.useManualTiming ? i.timestamp : performance.now();
        n = !1,
        i.delta = r ? 1e3 / 60 : Math.max(Math.min(a - i.timestamp, Le), 1),
        i.timestamp = a,
        i.isProcessing = !0,
        s.process(i),
        c.process(i),
        l.process(i),
        u.process(i),
        d.process(i),
        f.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(p))
    }
      , m = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(p)
    }
    ;
    return {
        schedule: Ie.reduce( (e, t) => {
            let r = o[t];
            return e[t] = (e, t=!1, i=!1) => (n || m(),
            r.schedule(e, t, i)),
            e
        }
        , {}),
        cancel: e => {
            for (let t = 0; t < Ie.length; t++)
                o[Ie[t]].cancel(e)
        }
        ,
        state: i,
        steps: o
    }
}
var {schedule: I, cancel: ze, state: Be, steps: Ve} = Re(typeof requestAnimationFrame < `u` ? requestAnimationFrame : De, !0)
  , He = (0,
S.createContext)({
    strict: !1
})
  , Ue = {
    animation: [`animate`, `variants`, `whileHover`, `whileTap`, `exit`, `whileInView`, `whileFocus`, `whileDrag`],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`]
}
  , We = {};
for (let e in Ue)
    We[e] = {
        isEnabled: t => Ue[e].some(e => !!t[e])
    };
function Ge(e) {
    for (let t in e)
        We[t] = {
            ...We[t],
            ...e[t]
        }
}
var Ke = new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.ignoreStrict.viewport`.split(`.`));
function qe(e) {
    return e.startsWith(`while`) || e.startsWith(`drag`) && e !== `draggable` || e.startsWith(`layout`) || e.startsWith(`onTap`) || e.startsWith(`onPan`) || e.startsWith(`onLayout`) || Ke.has(e)
}
var Je = c({
    default: () => Ye
}), Ye, Xe = o(( () => {
    throw Ye = {},
    Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`)
}
)), Ze = e => !qe(e);
function Qe(e) {
    e && (Ze = t => t.startsWith(`on`) ? !qe(t) : e(t))
}
try {
    Qe((Xe(),
    d(Je)).default)
} catch {}
function $e(e, t, n) {
    let r = {};
    for (let i in e)
        i === `values` && typeof e.values == `object` || (Ze(i) || n === !0 && qe(i) || !t && !qe(i) || e.draggable && i.startsWith(`onDrag`)) && (r[i] = e[i]);
    return r
}
function et(e) {
    if (typeof Proxy > `u`)
        return e;
    let t = new Map;
    return new Proxy( (...t) => e(...t),{
        get: (n, r) => r === `create` ? e : (t.has(r) || t.set(r, e(r)),
        t.get(r))
    })
}
var tt = (0,
S.createContext)({});
function nt(e) {
    return typeof e == `string` || Array.isArray(e)
}
function rt(e) {
    return typeof e == `object` && !!e && typeof e.start == `function`
}
var it = [`animate`, `whileInView`, `whileFocus`, `whileHover`, `whileTap`, `whileDrag`, `exit`]
  , at = [`initial`, ...it];
function ot(e) {
    return rt(e.animate) || at.some(t => nt(e[t]))
}
function st(e) {
    return !!(ot(e) || e.variants)
}
function ct(e, t) {
    if (ot(e)) {
        let {initial: t, animate: n} = e;
        return {
            initial: t === !1 || nt(t) ? t : void 0,
            animate: nt(n) ? n : void 0
        }
    }
    return e.inherit === !1 ? {} : t
}
function lt(e) {
    let {initial: t, animate: n} = ct(e, (0,
    S.useContext)(tt));
    return (0,
    S.useMemo)( () => ({
        initial: t,
        animate: n
    }), [ut(t), ut(n)])
}
function ut(e) {
    return Array.isArray(e) ? e.join(` `) : e
}
var dt = Symbol.for(`motionComponentSymbol`);
function ft(e) {
    return e && typeof e == `object` && Object.prototype.hasOwnProperty.call(e, `current`)
}
function pt(e, t, n) {
    return (0,
    S.useCallback)(r => {
        r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == `function` ? n(r) : ft(n) && (n.current = r))
    }
    , [t])
}
var mt = e => e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase()
  , ht = `data-` + mt(`framerAppearId`)
  , {schedule: gt, cancel: _t} = Re(queueMicrotask, !1)
  , vt = (0,
S.createContext)({});
function yt(e, t, n, r, i) {
    let {visualElement: a} = (0,
    S.useContext)(tt)
      , o = (0,
    S.useContext)(He)
      , s = (0,
    S.useContext)(he)
      , c = (0,
    S.useContext)(ge).reducedMotion
      , l = (0,
    S.useRef)(null);
    r ||= o.renderer,
    !l.current && r && (l.current = r(e, {
        visualState: t,
        parent: a,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: c
    }));
    let u = l.current
      , d = (0,
    S.useContext)(vt);
    u && !u.projection && i && (u.type === `html` || u.type === `svg`) && bt(l.current, n, i, d);
    let f = (0,
    S.useRef)(!1);
    (0,
    S.useInsertionEffect)( () => {
        u && f.current && u.update(n, s)
    }
    );
    let p = n[ht]
      , m = (0,
    S.useRef)(!!p && !window.MotionHandoffIsComplete?.call(window, p) && window.MotionHasOptimisedAnimation?.call(window, p));
    return Te( () => {
        u && (f.current = !0,
        window.MotionIsMounted = !0,
        u.updateFeatures(),
        gt.render(u.render),
        m.current && u.animationState && u.animationState.animateChanges())
    }
    ),
    (0,
    S.useEffect)( () => {
        u && (!m.current && u.animationState && u.animationState.animateChanges(),
        m.current &&= (queueMicrotask( () => {
            var e;
            (e = window.MotionHandoffMarkAsComplete) == null || e.call(window, p)
        }
        ),
        !1))
    }
    ),
    u
}
function bt(e, t, n, r) {
    let {layoutId: i, layout: a, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l} = t;
    e.projection = new n(e.latestValues,t[`data-framer-portal-id`] ? void 0 : xt(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: a,
        alwaysMeasureLayout: !!o || s && ft(s),
        visualElement: e,
        animationType: typeof a == `string` ? a : `both`,
        initialPromotionConfig: r,
        layoutScroll: c,
        layoutRoot: l
    })
}
function xt(e) {
    if (e)
        return e.options.allowProjection === !1 ? xt(e.parent) : e.projection
}
function St({preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: i}) {
    e && Ge(e);
    function a(a, o) {
        let s, c = {
            ...(0,
            S.useContext)(ge),
            ...a,
            layoutId: Ct(a)
        }, {isStatic: l} = c, u = lt(a), d = r(a, l);
        if (!l && we) {
            wt(c, e);
            let n = Tt(c);
            s = n.MeasureLayout,
            u.visualElement = yt(i, d, c, t, n.ProjectionNode)
        }
        return (0,
        F.jsxs)(tt.Provider, {
            value: u,
            children: [s && u.visualElement ? (0,
            F.jsx)(s, {
                visualElement: u.visualElement,
                ...c
            }) : null, n(i, a, pt(d, u.visualElement, o), d, l, u.visualElement)]
        })
    }
    a.displayName = `motion.${typeof i == `string` ? i : `create(${i.displayName ?? i.name ?? ``})`}`;
    let o = (0,
    S.forwardRef)(a);
    return o[dt] = i,
    o
}
function Ct({layoutId: e}) {
    let t = (0,
    S.useContext)(pe).id;
    return t && e !== void 0 ? t + `-` + e : e
}
function wt(e, t) {
    (0,
    S.useContext)(He).strict
}
function Tt(e) {
    let {drag: t, layout: n} = We;
    if (!t && !n)
        return {};
    let r = {
        ...t,
        ...n
    };
    return {
        MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}
var Et = [`animate`, `circle`, `defs`, `desc`, `ellipse`, `g`, `image`, `line`, `filter`, `marker`, `mask`, `metadata`, `path`, `pattern`, `polygon`, `polyline`, `rect`, `stop`, `switch`, `symbol`, `svg`, `text`, `tspan`, `use`, `view`];
function Dt(e) {
    return typeof e != `string` || e.includes(`-`) ? !1 : !!(Et.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function Ot(e) {
    let t = [{}, {}];
    return e?.values.forEach( (e, n) => {
        t[0][n] = e.get(),
        t[1][n] = e.getVelocity()
    }
    ),
    t
}
function kt(e, t, n, r) {
    if (typeof t == `function`) {
        let[i,a] = Ot(r);
        t = t(n === void 0 ? e.custom : n, i, a)
    }
    if (typeof t == `string` && (t = e.variants && e.variants[t]),
    typeof t == `function`) {
        let[i,a] = Ot(r);
        t = t(n === void 0 ? e.custom : n, i, a)
    }
    return t
}
var At = e => Array.isArray(e)
  , jt = e => !!(e && typeof e == `object` && e.mix && e.toValue)
  , Mt = e => At(e) ? e[e.length - 1] || 0 : e
  , Nt = e => !!(e && e.getVelocity);
function Pt(e) {
    let t = Nt(e) ? e.get() : e;
    return jt(t) ? t.toValue() : t
}
function Ft({scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n}, r, i, a) {
    let o = {
        latestValues: Lt(r, i, a, e),
        renderState: t()
    };
    return n && (o.onMount = e => n({
        props: r,
        current: e,
        ...o
    }),
    o.onUpdate = e => n(e)),
    o
}
var It = e => (t, n) => {
    let r = (0,
    S.useContext)(tt)
      , i = (0,
    S.useContext)(he)
      , a = () => Ft(e, t, r, i);
    return n ? a() : me(a)
}
;
function Lt(e, t, n, r) {
    let i = {}
      , a = r(e, {});
    for (let e in a)
        i[e] = Pt(a[e]);
    let {initial: o, animate: s} = e
      , c = ot(e)
      , l = st(e);
    t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    s === void 0 && (s = t.animate));
    let u = n ? n.initial === !1 : !1;
    u ||= o === !1;
    let d = u ? s : o;
    if (d && typeof d != `boolean` && !rt(d)) {
        let t = Array.isArray(d) ? d : [d];
        for (let n = 0; n < t.length; n++) {
            let r = kt(e, t[n]);
            if (r) {
                let {transitionEnd: e, transition: t, ...n} = r;
                for (let e in n) {
                    let t = n[e];
                    if (Array.isArray(t)) {
                        let e = u ? t.length - 1 : 0;
                        t = t[e]
                    }
                    t !== null && (i[e] = t)
                }
                for (let t in e)
                    i[t] = e[t]
            }
        }
    }
    return i
}
var Rt = [`transformPerspective`, `x`, `y`, `z`, `translateX`, `translateY`, `translateZ`, `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX`, `rotateY`, `rotateZ`, `skew`, `skewX`, `skewY`]
  , zt = new Set(Rt)
  , Bt = e => t => typeof t == `string` && t.startsWith(e)
  , Vt = Bt(`--`)
  , Ht = Bt(`var(--`)
  , Ut = e => Ht(e) ? Wt.test(e.split(`/*`)[0].trim()) : !1
  , Wt = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
  , L = (e, t) => t && typeof e == `number` ? t.transform(e) : e
  , Gt = (e, t, n) => n > t ? t : n < e ? e : n
  , Kt = {
    test: e => typeof e == `number`,
    parse: parseFloat,
    transform: e => e
}
  , qt = {
    ...Kt,
    transform: e => Gt(0, 1, e)
}
  , Jt = {
    ...Kt,
    default: 1
}
  , Yt = e => ({
    test: t => typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , Xt = Yt(`deg`)
  , Zt = Yt(`%`)
  , R = Yt(`px`)
  , Qt = Yt(`vh`)
  , $t = Yt(`vw`)
  , en = {
    ...Zt,
    parse: e => Zt.parse(e) / 100,
    transform: e => Zt.transform(e * 100)
}
  , tn = {
    borderWidth: R,
    borderTopWidth: R,
    borderRightWidth: R,
    borderBottomWidth: R,
    borderLeftWidth: R,
    borderRadius: R,
    radius: R,
    borderTopLeftRadius: R,
    borderTopRightRadius: R,
    borderBottomRightRadius: R,
    borderBottomLeftRadius: R,
    width: R,
    maxWidth: R,
    height: R,
    maxHeight: R,
    top: R,
    right: R,
    bottom: R,
    left: R,
    padding: R,
    paddingTop: R,
    paddingRight: R,
    paddingBottom: R,
    paddingLeft: R,
    margin: R,
    marginTop: R,
    marginRight: R,
    marginBottom: R,
    marginLeft: R,
    backgroundPositionX: R,
    backgroundPositionY: R
}
  , nn = {
    rotate: Xt,
    rotateX: Xt,
    rotateY: Xt,
    rotateZ: Xt,
    scale: Jt,
    scaleX: Jt,
    scaleY: Jt,
    scaleZ: Jt,
    skew: Xt,
    skewX: Xt,
    skewY: Xt,
    distance: R,
    translateX: R,
    translateY: R,
    translateZ: R,
    x: R,
    y: R,
    z: R,
    perspective: R,
    transformPerspective: R,
    opacity: qt,
    originX: en,
    originY: en,
    originZ: R
}
  , rn = {
    ...Kt,
    transform: Math.round
}
  , an = {
    ...tn,
    ...nn,
    zIndex: rn,
    size: R,
    fillOpacity: qt,
    strokeOpacity: qt,
    numOctaves: rn
}
  , on = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`
}
  , sn = Rt.length;
function cn(e, t, n) {
    let r = ``
      , i = !0;
    for (let a = 0; a < sn; a++) {
        let o = Rt[a]
          , s = e[o];
        if (s === void 0)
            continue;
        let c = !0;
        if (c = typeof s == `number` ? s === +!!o.startsWith(`scale`) : parseFloat(s) === 0,
        !c || n) {
            let e = L(s, an[o]);
            if (!c) {
                i = !1;
                let t = on[o] || o;
                r += `${t}(${e}) `
            }
            n && (t[o] = e)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? `` : r) : i && (r = `none`),
    r
}
function ln(e, t, n) {
    let {style: r, vars: i, transformOrigin: a} = e
      , o = !1
      , s = !1;
    for (let e in t) {
        let n = t[e];
        if (zt.has(e)) {
            o = !0;
            continue
        } else if (Vt(e)) {
            i[e] = n;
            continue
        } else {
            let t = L(n, an[e]);
            e.startsWith(`origin`) ? (s = !0,
            a[e] = t) : r[e] = t
        }
    }
    if (t.transform || (o || n ? r.transform = cn(t, e.transform, n) : r.transform &&= `none`),
    s) {
        let {originX: e=`50%`, originY: t=`50%`, originZ: n=0} = a;
        r.transformOrigin = `${e} ${t} ${n}`
    }
}
var un = {
    offset: `stroke-dashoffset`,
    array: `stroke-dasharray`
}
  , dn = {
    offset: `strokeDashoffset`,
    array: `strokeDasharray`
};
function fn(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    let a = i ? un : dn;
    e[a.offset] = R.transform(-r);
    let o = R.transform(t)
      , s = R.transform(n);
    e[a.array] = `${o} ${s}`
}
function pn(e, t, n) {
    return typeof e == `string` ? e : R.transform(t + n * e)
}
function mn(e, t, n) {
    return `${pn(t, e.x, e.width)} ${pn(n, e.y, e.height)}`
}
function hn(e, {attrX: t, attrY: n, attrScale: r, originX: i, originY: a, pathLength: o, pathSpacing: s=1, pathOffset: c=0, ...l}, u, d) {
    if (ln(e, l, d),
    u) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    let {attrs: f, style: p, dimensions: m} = e;
    f.transform && (m && (p.transform = f.transform),
    delete f.transform),
    m && (i !== void 0 || a !== void 0 || p.transform) && (p.transformOrigin = mn(m, i === void 0 ? .5 : i, a === void 0 ? .5 : a)),
    t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    o !== void 0 && fn(f, o, s, c, !1)
}
var gn = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
})
  , _n = () => ({
    ...gn(),
    attrs: {}
})
  , vn = e => typeof e == `string` && e.toLowerCase() === `svg`;
function yn(e, {style: t, vars: n}, r, i) {
    Object.assign(e.style, t, i && i.getProjectionStyles(r));
    for (let t in n)
        e.style.setProperty(t, n[t])
}
var bn = new Set([`baseFrequency`, `diffuseConstant`, `kernelMatrix`, `kernelUnitLength`, `keySplines`, `keyTimes`, `limitingConeAngle`, `markerHeight`, `markerWidth`, `numOctaves`, `targetX`, `targetY`, `surfaceScale`, `specularConstant`, `specularExponent`, `stdDeviation`, `tableValues`, `viewBox`, `gradientTransform`, `pathLength`, `startOffset`, `textLength`, `lengthAdjust`]);
function xn(e, t, n, r) {
    yn(e, t, void 0, r);
    for (let n in t.attrs)
        e.setAttribute(bn.has(n) ? n : mt(n), t.attrs[n])
}
var Sn = {};
function Cn(e) {
    Object.assign(Sn, e)
}
function wn(e, {layout: t, layoutId: n}) {
    return zt.has(e) || e.startsWith(`origin`) || (t || n !== void 0) && (!!Sn[e] || e === `opacity`)
}
function Tn(e, t, n) {
    let {style: r} = e
      , i = {};
    for (let a in r)
        (Nt(r[a]) || t.style && Nt(t.style[a]) || wn(a, e) || n?.getValue(a)?.liveStyle !== void 0) && (i[a] = r[a]);
    return i
}
function En(e, t, n) {
    let r = Tn(e, t, n);
    for (let n in e)
        if (Nt(e[n]) || Nt(t[n])) {
            let t = Rt.indexOf(n) === -1 ? n : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
            r[t] = e[n]
        }
    return r
}
function Dn(e, t) {
    try {
        t.dimensions = typeof e.getBBox == `function` ? e.getBBox() : e.getBoundingClientRect()
    } catch {
        t.dimensions = {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        }
    }
}
var On = [`x`, `y`, `width`, `height`, `cx`, `cy`, `r`]
  , kn = {
    useVisualState: It({
        scrapeMotionValuesFromProps: En,
        createRenderState: _n,
        onUpdate: ({props: e, prevProps: t, current: n, renderState: r, latestValues: i}) => {
            if (!n)
                return;
            let a = !!e.drag;
            if (!a) {
                for (let e in i)
                    if (zt.has(e)) {
                        a = !0;
                        break
                    }
            }
            if (!a)
                return;
            let o = !t;
            if (t)
                for (let n = 0; n < On.length; n++) {
                    let r = On[n];
                    e[r] !== t[r] && (o = !0)
                }
            o && I.read( () => {
                Dn(n, r),
                I.render( () => {
                    hn(r, i, vn(n.tagName), e.transformTemplate),
                    xn(n, r)
                }
                )
            }
            )
        }
    })
}
  , An = {
    useVisualState: It({
        scrapeMotionValuesFromProps: Tn,
        createRenderState: gn
    })
};
function jn(e, t, n) {
    for (let r in t)
        !Nt(t[r]) && !wn(r, n) && (e[r] = t[r])
}
function Mn({transformTemplate: e}, t) {
    return (0,
    S.useMemo)( () => {
        let n = gn();
        return ln(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function Nn(e, t) {
    let n = e.style || {}
      , r = {};
    return jn(r, n, e),
    Object.assign(r, Mn(e, t)),
    r
}
function Pn(e, t) {
    let n = {}
      , r = Nn(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`,
    r.touchAction = e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
function Fn(e, t, n, r) {
    let i = (0,
    S.useMemo)( () => {
        let n = _n();
        return hn(n, t, vn(r), e.transformTemplate),
        {
            ...n.attrs,
            style: {
                ...n.style
            }
        }
    }
    , [t]);
    if (e.style) {
        let t = {};
        jn(t, e.style, e),
        i.style = {
            ...t,
            ...i.style
        }
    }
    return i
}
function In(e=!1) {
    return (t, n, r, {latestValues: i}, a) => {
        let o = (Dt(t) ? Fn : Pn)(n, i, a, t)
          , s = $e(n, typeof t == `string`, e)
          , c = t === S.Fragment ? {} : {
            ...s,
            ...o,
            ref: r
        }
          , {children: l} = n
          , u = (0,
        S.useMemo)( () => Nt(l) ? l.get() : l, [l]);
        return (0,
        S.createElement)(t, {
            ...c,
            children: u
        })
    }
}
function Ln(e, t) {
    return function(n, {forwardMotionProps: r}={
        forwardMotionProps: !1
    }) {
        return St({
            ...Dt(n) ? kn : An,
            preloadedFeatures: e,
            useRender: In(r),
            createVisualElement: t,
            Component: n
        })
    }
}
function Rn(e, t) {
    if (!Array.isArray(t))
        return !1;
    let n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
function zn(e, t, n) {
    let r = e.getProps();
    return kt(r, t, n === void 0 ? r.custom : n, e)
}
var Bn = Ae( () => window.ScrollTimeline !== void 0)
  , Vn = class {
    constructor(e) {
        this.stop = () => this.runAll(`stop`),
        this.animations = e.filter(Boolean)
    }
    get finished() {
        return Promise.all(this.animations.map(e => `finished`in e ? e.finished : e))
    }
    getAll(e) {
        return this.animations[0][e]
    }
    setAll(e, t) {
        for (let n = 0; n < this.animations.length; n++)
            this.animations[n][e] = t
    }
    attachTimeline(e, t) {
        let n = this.animations.map(n => {
            if (Bn() && n.attachTimeline)
                return n.attachTimeline(e);
            if (typeof t == `function`)
                return t(n)
        }
        );
        return () => {
            n.forEach( (e, t) => {
                e && e(),
                this.animations[t].stop()
            }
            )
        }
    }
    get time() {
        return this.getAll(`time`)
    }
    set time(e) {
        this.setAll(`time`, e)
    }
    get speed() {
        return this.getAll(`speed`)
    }
    set speed(e) {
        this.setAll(`speed`, e)
    }
    get startTime() {
        return this.getAll(`startTime`)
    }
    get duration() {
        let e = 0;
        for (let t = 0; t < this.animations.length; t++)
            e = Math.max(e, this.animations[t].duration);
        return e
    }
    runAll(e) {
        this.animations.forEach(t => t[e]())
    }
    flatten() {
        this.runAll(`flatten`)
    }
    play() {
        this.runAll(`play`)
    }
    pause() {
        this.runAll(`pause`)
    }
    cancel() {
        this.runAll(`cancel`)
    }
    complete() {
        this.runAll(`complete`)
    }
}
  , Hn = class extends Vn {
    then(e, t) {
        return Promise.all(this.animations).then(e).catch(t)
    }
}
;
function Un(e, t) {
    return e ? e[t] || e.default || e : void 0
}
var Wn = 2e4;
function Gn(e) {
    let t = 0
      , n = e.next(t);
    for (; !n.done && t < 2e4; )
        t += 50,
        n = e.next(t);
    return t >= 2e4 ? 1 / 0 : t
}
function Kn(e) {
    return typeof e == `function`
}
function qn(e, t) {
    e.timeline = t,
    e.onfinish = null
}
var Jn = e => Array.isArray(e) && typeof e[0] == `number`
  , Yn = {
    linearEasing: void 0
};
function Xn(e, t) {
    let n = Ae(e);
    return () => Yn[t] ?? n()
}
var Zn = Xn( () => {
    try {
        document.createElement(`div`).animate({
            opacity: 0
        }, {
            easing: `linear(0, 1)`
        })
    } catch {
        return !1
    }
    return !0
}
, `linearEasing`)
  , Qn = (e, t, n=10) => {
    let r = ``
      , i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++)
        r += e(je(0, i - 1, t)) + `, `;
    return `linear(${r.substring(0, r.length - 2)})`
}
;
function $n(e) {
    return !!(typeof e == `function` && Zn() || !e || typeof e == `string` && (e in tr || Zn()) || Jn(e) || Array.isArray(e) && e.every($n))
}
var er = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , tr = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: er([0, .65, .55, 1]),
    circOut: er([.55, 0, 1, .45]),
    backIn: er([.31, .01, .66, -.59]),
    backOut: er([.33, 1.53, .69, .99])
};
function nr(e, t) {
    if (e)
        return typeof e == `function` && Zn() ? Qn(e, t) : Jn(e) ? er(e) : Array.isArray(e) ? e.map(e => nr(e, t) || tr.easeOut) : tr[e]
}
var rr = {
    x: !1,
    y: !1
};
function ir() {
    return rr.x || rr.y
}
function ar(e, t, n) {
    if (e instanceof Element)
        return [e];
    if (typeof e == `string`) {
        let r = document;
        t && (r = t.current);
        let i = n?.[e] ?? r.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e)
}
function or(e, t) {
    let n = ar(e)
      , r = new AbortController;
    return [n, {
        passive: !0,
        ...t,
        signal: r.signal
    }, () => r.abort()]
}
function sr(e) {
    return t => {
        t.pointerType === `touch` || ir() || e(t)
    }
}
function cr(e, t, n={}) {
    let[r,i,a] = or(e, n)
      , o = sr(e => {
        let {target: n} = e
          , r = t(e);
        if (typeof r != `function` || !n)
            return;
        let a = sr(e => {
            r(e),
            n.removeEventListener(`pointerleave`, a)
        }
        );
        n.addEventListener(`pointerleave`, a, i)
    }
    );
    return r.forEach(e => {
        e.addEventListener(`pointerenter`, o, i)
    }
    ),
    a
}
var lr = (e, t) => t ? e === t ? !0 : lr(e, t.parentElement) : !1
  , ur = e => e.pointerType === `mouse` ? typeof e.button != `number` || e.button <= 0 : e.isPrimary !== !1
  , dr = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function fr(e) {
    return dr.has(e.tagName) || e.tabIndex !== -1
}
var pr = new WeakSet;
function mr(e) {
    return t => {
        t.key === `Enter` && e(t)
    }
}
function hr(e, t) {
    e.dispatchEvent(new PointerEvent(`pointer` + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
var gr = (e, t) => {
    let n = e.currentTarget;
    if (!n)
        return;
    let r = mr( () => {
        if (pr.has(n))
            return;
        hr(n, `down`);
        let e = mr( () => {
            hr(n, `up`)
        }
        );
        n.addEventListener(`keyup`, e, t),
        n.addEventListener(`blur`, () => hr(n, `cancel`), t)
    }
    );
    n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t)
}
;
function _r(e) {
    return ur(e) && !ir()
}
function vr(e, t, n={}) {
    let[r,i,a] = or(e, n)
      , o = e => {
        let r = e.currentTarget;
        if (!_r(e) || pr.has(r))
            return;
        pr.add(r);
        let a = t(e)
          , o = (e, t) => {
            window.removeEventListener(`pointerup`, s),
            window.removeEventListener(`pointercancel`, c),
            !(!_r(e) || !pr.has(r)) && (pr.delete(r),
            typeof a == `function` && a(e, {
                success: t
            }))
        }
          , s = e => {
            o(e, n.useGlobalTarget || lr(r, e.target))
        }
          , c = e => {
            o(e, !1)
        }
        ;
        window.addEventListener(`pointerup`, s, i),
        window.addEventListener(`pointercancel`, c, i)
    }
    ;
    return r.forEach(e => {
        !fr(e) && e.getAttribute(`tabindex`) === null && (e.tabIndex = 0),
        (n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        e.addEventListener(`focus`, e => gr(e, i), i)
    }
    ),
    a
}
function yr(e) {
    return e === `x` || e === `y` ? rr[e] ? null : (rr[e] = !0,
    () => {
        rr[e] = !1
    }
    ) : rr.x || rr.y ? null : (rr.x = rr.y = !0,
    () => {
        rr.x = rr.y = !1
    }
    )
}
var br = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...Rt]), xr;
function Sr() {
    xr = void 0
}
var Cr = {
    now: () => (xr === void 0 && Cr.set(Be.isProcessing || Pe.useManualTiming ? Be.timestamp : performance.now()),
    xr),
    set: e => {
        xr = e,
        queueMicrotask(Sr)
    }
};
function wr(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Tr(e, t) {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
var Er = class {
    constructor() {
        this.subscriptions = []
    }
    add(e) {
        return wr(this.subscriptions, e),
        () => Tr(this.subscriptions, e)
    }
    notify(e, t, n) {
        let r = this.subscriptions.length;
        if (r)
            if (r === 1)
                this.subscriptions[0](e, t, n);
            else
                for (let i = 0; i < r; i++) {
                    let r = this.subscriptions[i];
                    r && r(e, t, n)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
;
function Dr(e, t) {
    return t ? 1e3 / t * e : 0
}
var Or = 30
  , kr = e => !isNaN(parseFloat(e))
  , Ar = {
    current: void 0
}
  , jr = class {
    constructor(e, t={}) {
        this.version = `11.18.2`,
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = (e, t=!0) => {
            let n = Cr.now();
            this.updatedAt !== n && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(e),
            this.current !== this.prev && this.events.change && this.events.change.notify(this.current),
            t && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(e),
        this.owner = t.owner
    }
    setCurrent(e) {
        this.current = e,
        this.updatedAt = Cr.now(),
        this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = kr(this.current))
    }
    setPrevFrameValue(e=this.current) {
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(e) {
        return this.on(`change`, e)
    }
    on(e, t) {
        this.events[e] || (this.events[e] = new Er);
        let n = this.events[e].add(t);
        return e === `change` ? () => {
            n(),
            I.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : n
    }
    clearListeners() {
        for (let e in this.events)
            this.events[e].clear()
    }
    attach(e, t) {
        this.passiveEffect = e,
        this.stopPassiveEffect = t
    }
    set(e, t=!0) {
        !t || !this.passiveEffect ? this.updateAndNotify(e, t) : this.passiveEffect(e, this.updateAndNotify)
    }
    setWithVelocity(e, t, n) {
        this.set(t),
        this.prev = void 0,
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt - n
    }
    jump(e, t=!0) {
        this.updateAndNotify(e),
        this.prev = e,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return Ar.current && Ar.current.push(this),
        this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        let e = Cr.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Or)
            return 0;
        let t = Math.min(this.updatedAt - this.prevUpdatedAt, Or);
        return Dr(parseFloat(this.current) - parseFloat(this.prevFrameValue), t)
    }
    start(e) {
        return this.stop(),
        new Promise(t => {
            this.hasAnimated = !0,
            this.animation = e(t),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
;
function Mr(e, t) {
    return new jr(e,t)
}
function Nr(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Mr(n))
}
function Pr(e, t) {
    let {transitionEnd: n={}, transition: r={}, ...i} = zn(e, t) || {};
    i = {
        ...i,
        ...n
    };
    for (let t in i)
        Nr(e, t, Mt(i[t]))
}
function Fr(e) {
    return !!(Nt(e) && e.add)
}
function Ir(e, t) {
    let n = e.getValue(`willChange`);
    if (Fr(n))
        return n.add(t)
}
function Lr(e) {
    return e.props[ht]
}
var Rr = {
    current: !1
}
  , zr = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , Br = 1e-7
  , Vr = 12;
function Hr(e, t, n, r, i) {
    let a, o, s = 0;
    do
        o = t + (n - t) / 2,
        a = zr(o, r, i) - e,
        a > 0 ? n = o : t = o;
    while (Math.abs(a) > Br && ++s < Vr);
    return o
}
function Ur(e, t, n, r) {
    if (e === t && n === r)
        return De;
    let i = t => Hr(t, 0, 1, e, n);
    return e => e === 0 || e === 1 ? e : zr(i(e), t, r)
}
var Wr = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Gr = e => t => 1 - e(1 - t)
  , Kr = Ur(.33, 1.53, .69, .99)
  , qr = Gr(Kr)
  , Jr = Wr(qr)
  , Yr = e => (e *= 2) < 1 ? .5 * qr(e) : .5 * (2 - 2 ** (-10 * (e - 1)))
  , Xr = e => 1 - Math.sin(Math.acos(e))
  , Zr = Gr(Xr)
  , Qr = Wr(Xr)
  , $r = e => /^0[^.\s]+$/u.test(e);
function ei(e) {
    return typeof e == `number` ? e === 0 : e === null ? !0 : e === `none` || e === `0` || $r(e)
}
var ti = e => Math.round(e * 1e5) / 1e5
  , ni = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function ri(e) {
    return e == null
}
var ii = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , ai = (e, t) => n => !!(typeof n == `string` && ii.test(n) && n.startsWith(e) || t && !ri(n) && Object.prototype.hasOwnProperty.call(n, t))
  , oi = (e, t, n) => r => {
    if (typeof r != `string`)
        return r;
    let[i,a,o,s] = r.match(ni);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(a),
        [n]: parseFloat(o),
        alpha: s === void 0 ? 1 : parseFloat(s)
    }
}
  , si = e => Gt(0, 255, e)
  , ci = {
    ...Kt,
    transform: e => Math.round(si(e))
}
  , li = {
    test: ai(`rgb`, `red`),
    parse: oi(`red`, `green`, `blue`),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => `rgba(` + ci.transform(e) + `, ` + ci.transform(t) + `, ` + ci.transform(n) + `, ` + ti(qt.transform(r)) + `)`
};
function z(e) {
    let t = ``
      , n = ``
      , r = ``
      , i = ``;
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
var ui = {
    test: ai(`#`),
    parse: z,
    transform: li.transform
}
  , di = {
    test: ai(`hsl`, `hue`),
    parse: oi(`hue`, `saturation`, `lightness`),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => `hsla(` + Math.round(e) + `, ` + Zt.transform(ti(t)) + `, ` + Zt.transform(ti(n)) + `, ` + ti(qt.transform(r)) + `)`
}
  , fi = {
    test: e => li.test(e) || ui.test(e) || di.test(e),
    parse: e => li.test(e) ? li.parse(e) : di.test(e) ? di.parse(e) : ui.parse(e),
    transform: e => typeof e == `string` ? e : e.hasOwnProperty(`red`) ? li.transform(e) : di.transform(e)
}
  , pi = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function mi(e) {
    return isNaN(e) && typeof e == `string` && (e.match(ni)?.length || 0) + (e.match(pi)?.length || 0) > 0
}
var hi = `number`
  , gi = `color`
  , _i = `var`
  , vi = `var(`
  , yi = "${}"
  , bi = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function xi(e) {
    let t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = []
      , a = 0;
    return {
        values: n,
        split: t.replace(bi, e => (fi.test(e) ? (r.color.push(a),
        i.push(gi),
        n.push(fi.parse(e))) : e.startsWith(vi) ? (r.var.push(a),
        i.push(_i),
        n.push(e)) : (r.number.push(a),
        i.push(hi),
        n.push(parseFloat(e))),
        ++a,
        yi)).split(yi),
        indexes: r,
        types: i
    }
}
function Si(e) {
    return xi(e).values
}
function Ci(e) {
    let {split: t, types: n} = xi(e)
      , r = t.length;
    return e => {
        let i = ``;
        for (let a = 0; a < r; a++)
            if (i += t[a],
            e[a] !== void 0) {
                let t = n[a];
                t === hi ? i += ti(e[a]) : t === gi ? i += fi.transform(e[a]) : i += e[a]
            }
        return i
    }
}
var wi = e => typeof e == `number` ? 0 : e;
function Ti(e) {
    let t = Si(e);
    return Ci(e)(t.map(wi))
}
var Ei = {
    test: mi,
    parse: Si,
    createTransformer: Ci,
    getAnimatableNone: Ti
}
  , Di = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function Oi(e) {
    let[t,n] = e.slice(0, -1).split(`(`);
    if (t === `drop-shadow`)
        return e;
    let[r] = n.match(ni) || [];
    if (!r)
        return e;
    let i = n.replace(r, ``)
      , a = +!!Di.has(t);
    return r !== n && (a *= 100),
    t + `(` + a + i + `)`
}
var ki = /\b([a-z-]*)\(.*?\)/gu
  , Ai = {
    ...Ei,
    getAnimatableNone: e => {
        let t = e.match(ki);
        return t ? t.map(Oi).join(` `) : e
    }
}
  , ji = {
    ...an,
    color: fi,
    backgroundColor: fi,
    outlineColor: fi,
    fill: fi,
    stroke: fi,
    borderColor: fi,
    borderTopColor: fi,
    borderRightColor: fi,
    borderBottomColor: fi,
    borderLeftColor: fi,
    filter: Ai,
    WebkitFilter: Ai
}
  , Mi = e => ji[e];
function Ni(e, t) {
    let n = Mi(e);
    return n !== Ai && (n = Ei),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
var Pi = new Set([`auto`, `none`, `0`]);
function Fi(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        let t = e[r];
        typeof t == `string` && !Pi.has(t) && xi(t).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (let r of t)
            e[r] = Ni(n, i)
}
var Ii = e => e === Kt || e === R
  , Li = (e, t) => parseFloat(e.split(`, `)[t])
  , Ri = (e, t) => (n, {transform: r}) => {
    if (r === `none` || !r)
        return 0;
    let i = r.match(/^matrix3d\((.+)\)$/u);
    if (i)
        return Li(i[1], t);
    {
        let t = r.match(/^matrix\((.+)\)$/u);
        return t ? Li(t[1], e) : 0
    }
}
  , zi = new Set([`x`, `y`, `z`])
  , Bi = Rt.filter(e => !zi.has(e));
function Vi(e) {
    let t = [];
    return Bi.forEach(n => {
        let r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(+!!n.startsWith(`scale`)))
    }
    ),
    t
}
var Hi = {
    width: ({x: e}, {paddingLeft: t=`0`, paddingRight: n=`0`}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t=`0`, paddingBottom: n=`0`}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: Ri(4, 13),
    y: Ri(5, 14)
};
Hi.translateX = Hi.x,
Hi.translateY = Hi.y;
var Ui = new Set
  , Wi = !1
  , Gi = !1;
function Ki() {
    if (Gi) {
        let e = Array.from(Ui).filter(e => e.needsMeasurement)
          , t = new Set(e.map(e => e.element))
          , n = new Map;
        t.forEach(e => {
            let t = Vi(e);
            t.length && (n.set(e, t),
            e.render())
        }
        ),
        e.forEach(e => e.measureInitialState()),
        t.forEach(e => {
            e.render();
            let t = n.get(e);
            t && t.forEach( ([t,n]) => {
                var r;
                (r = e.getValue(t)) == null || r.set(n)
            }
            )
        }
        ),
        e.forEach(e => e.measureEndState()),
        e.forEach(e => {
            e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY)
        }
        )
    }
    Gi = !1,
    Wi = !1,
    Ui.forEach(e => e.complete()),
    Ui.clear()
}
function qi() {
    Ui.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Gi = !0)
    }
    )
}
function Ji() {
    qi(),
    Ki()
}
var B = class {
    constructor(e, t, n, r, i, a=!1) {
        this.isComplete = !1,
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.isScheduled = !1,
        this.unresolvedKeyframes = [...e],
        this.onComplete = t,
        this.name = n,
        this.motionValue = r,
        this.element = i,
        this.isAsync = a
    }
    scheduleResolve() {
        this.isScheduled = !0,
        this.isAsync ? (Ui.add(this),
        Wi || (Wi = !0,
        I.read(qi),
        I.resolveKeyframes(Ki))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        let {unresolvedKeyframes: e, name: t, element: n, motionValue: r} = this;
        for (let i = 0; i < e.length; i++)
            if (e[i] === null)
                if (i === 0) {
                    let i = r?.get()
                      , a = e[e.length - 1];
                    if (i !== void 0)
                        e[0] = i;
                    else if (n && t) {
                        let r = n.readValue(t, a);
                        r != null && (e[0] = r)
                    }
                    e[0] === void 0 && (e[0] = a),
                    r && i === void 0 && r.set(e[0])
                } else
                    e[i] = e[i - 1]
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
        this.isComplete = !0,
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        Ui.delete(this)
    }
    cancel() {
        this.isComplete || (this.isScheduled = !1,
        Ui.delete(this))
    }
    resume() {
        this.isComplete || this.scheduleResolve()
    }
}
  , V = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e)
  , Yi = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Xi(e) {
    let t = Yi.exec(e);
    if (!t)
        return [, ];
    let[,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
var Zi = 4;
function Qi(e, t, n=1) {
    ke(n <= Zi, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
    let[r,i] = Xi(e);
    if (!r)
        return;
    let a = window.getComputedStyle(t).getPropertyValue(r);
    if (a) {
        let e = a.trim();
        return V(e) ? parseFloat(e) : e
    }
    return Ut(i) ? Qi(i, t, n + 1) : i
}
var $i = e => t => t.test(e)
  , ea = [Kt, R, Zt, Xt, $t, Qt, {
    test: e => e === `auto`,
    parse: e => e
}]
  , ta = e => ea.find($i(e))
  , na = class extends B {
    constructor(e, t, n, r, i) {
        super(e, t, n, r, i, !0)
    }
    readKeyframes() {
        let {unresolvedKeyframes: e, element: t, name: n} = this;
        if (!t || !t.current)
            return;
        super.readKeyframes();
        for (let n = 0; n < e.length; n++) {
            let r = e[n];
            if (typeof r == `string` && (r = r.trim(),
            Ut(r))) {
                let i = Qi(r, t.current);
                i !== void 0 && (e[n] = i),
                n === e.length - 1 && (this.finalKeyframe = r)
            }
        }
        if (this.resolveNoneKeyframes(),
        !br.has(n) || e.length !== 2)
            return;
        let[r,i] = e
          , a = ta(r)
          , o = ta(i);
        if (a !== o)
            if (Ii(a) && Ii(o))
                for (let t = 0; t < e.length; t++) {
                    let n = e[t];
                    typeof n == `string` && (e[t] = parseFloat(n))
                }
            else
                this.needsMeasurement = !0
    }
    resolveNoneKeyframes() {
        let {unresolvedKeyframes: e, name: t} = this
          , n = [];
        for (let t = 0; t < e.length; t++)
            ei(e[t]) && n.push(t);
        n.length && Fi(e, n, t)
    }
    measureInitialState() {
        let {element: e, unresolvedKeyframes: t, name: n} = this;
        if (!e || !e.current)
            return;
        n === `height` && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Hi[n](e.measureViewportBox(), window.getComputedStyle(e.current)),
        t[0] = this.measuredOrigin;
        let r = t[t.length - 1];
        r !== void 0 && e.getValue(n, r).jump(r, !1)
    }
    measureEndState() {
        let {element: e, name: t, unresolvedKeyframes: n} = this;
        if (!e || !e.current)
            return;
        let r = e.getValue(t);
        r && r.jump(this.measuredOrigin, !1);
        let i = n.length - 1
          , a = n[i];
        n[i] = Hi[t](e.measureViewportBox(), window.getComputedStyle(e.current)),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        this.removedTransforms?.length && this.removedTransforms.forEach( ([t,n]) => {
            e.getValue(t).set(n)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
  , ra = (e, t) => t === `zIndex` ? !1 : !!(typeof e == `number` || Array.isArray(e) || typeof e == `string` && (Ei.test(e) || e === `0`) && !e.startsWith(`url(`));
function ia(e) {
    let t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function aa(e, t, n, r) {
    let i = e[0];
    if (i === null)
        return !1;
    if (t === `display` || t === `visibility`)
        return !0;
    let a = e[e.length - 1]
      , o = ra(i, t)
      , s = ra(a, t);
    return Oe(o === s, `You are trying to animate ${t} from "${i}" to "${a}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${a} via the \`style\` property.`),
    !o || !s ? !1 : ia(e) || (n === `spring` || Kn(n)) && r
}
var oa = e => e !== null;
function sa(e, {repeat: t, repeatType: n=`loop`}, r) {
    let i = e.filter(oa)
      , a = t && n !== `loop` && t % 2 == 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
var ca = 40
  , la = class {
    constructor({autoplay: e=!0, delay: t=0, type: n=`keyframes`, repeat: r=0, repeatDelay: i=0, repeatType: a=`loop`, ...o}) {
        this.isStopped = !1,
        this.hasAttemptedResolve = !1,
        this.createdAt = Cr.now(),
        this.options = {
            autoplay: e,
            delay: t,
            type: n,
            repeat: r,
            repeatDelay: i,
            repeatType: a,
            ...o
        },
        this.updateFinishedPromise()
    }
    calcStartTime() {
        return this.resolvedAt && this.resolvedAt - this.createdAt > ca ? this.resolvedAt : this.createdAt
    }
    get resolved() {
        return !this._resolved && !this.hasAttemptedResolve && Ji(),
        this._resolved
    }
    onKeyframesResolved(e, t) {
        this.resolvedAt = Cr.now(),
        this.hasAttemptedResolve = !0;
        let {name: n, type: r, velocity: i, delay: a, onComplete: o, onUpdate: s, isGenerator: c} = this.options;
        if (!c && !aa(e, n, r, i))
            if (Rr.current || !a) {
                s && s(sa(e, this.options, t)),
                o && o(),
                this.resolveFinishedPromise();
                return
            } else
                this.options.duration = 0;
        let l = this.initPlayback(e, t);
        l !== !1 && (this._resolved = {
            keyframes: e,
            finalKeyframe: t,
            ...l
        },
        this.onPostResolved())
    }
    onPostResolved() {}
    then(e, t) {
        return this.currentFinishedPromise.then(e, t)
    }
    flatten() {
        this.options.type = `keyframes`,
        this.options.ease = `linear`
    }
    updateFinishedPromise() {
        this.currentFinishedPromise = new Promise(e => {
            this.resolveFinishedPromise = e
        }
        )
    }
}
  , H = (e, t, n) => e + (t - e) * n;
function ua(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function da({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , a = 0
      , o = 0;
    if (!t)
        i = a = o = n;
    else {
        let r = n < .5 ? n * (1 + t) : n + t - n * t
          , s = 2 * n - r;
        i = ua(s, r, e + 1 / 3),
        a = ua(s, r, e),
        o = ua(s, r, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(a * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function fa(e, t) {
    return n => n > 0 ? t : e
}
var pa = (e, t, n) => {
    let r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , ma = [ui, li, di]
  , ha = e => ma.find(t => t.test(e));
function ga(e) {
    let t = ha(e);
    if (Oe(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`),
    !t)
        return !1;
    let n = t.parse(e);
    return t === di && (n = da(n)),
    n
}
var _a = (e, t) => {
    let n = ga(e)
      , r = ga(t);
    if (!n || !r)
        return fa(e, t);
    let i = {
        ...n
    };
    return e => (i.red = pa(n.red, r.red, e),
    i.green = pa(n.green, r.green, e),
    i.blue = pa(n.blue, r.blue, e),
    i.alpha = H(n.alpha, r.alpha, e),
    li.transform(i))
}
  , va = (e, t) => n => t(e(n))
  , ya = (...e) => e.reduce(va)
  , ba = new Set([`none`, `hidden`]);
function xa(e, t) {
    return ba.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function Sa(e, t) {
    return n => H(e, t, n)
}
function Ca(e) {
    return typeof e == `number` ? Sa : typeof e == `string` ? Ut(e) ? fa : fi.test(e) ? _a : Ea : Array.isArray(e) ? wa : typeof e == `object` ? fi.test(e) ? _a : Ta : fa
}
function wa(e, t) {
    let n = [...e]
      , r = n.length
      , i = e.map( (e, n) => Ca(e)(e, t[n]));
    return e => {
        for (let t = 0; t < r; t++)
            n[t] = i[t](e);
        return n
    }
}
function Ta(e, t) {
    let n = {
        ...e,
        ...t
    }
      , r = {};
    for (let i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = Ca(e[i])(e[i], t[i]));
    return e => {
        for (let t in r)
            n[t] = r[t](e);
        return n
    }
}
function U(e, t) {
    let n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        let a = t.types[i]
          , o = e.indexes[a][r[a]];
        n[i] = e.values[o] ?? 0,
        r[a]++
    }
    return n
}
var Ea = (e, t) => {
    let n = Ei.createTransformer(t)
      , r = xi(e)
      , i = xi(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? ba.has(e) && !i.values.length || ba.has(t) && !r.values.length ? xa(e, t) : ya(wa(U(r, i), i.values), n) : (Oe(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`),
    fa(e, t))
}
;
function Da(e, t, n) {
    return typeof e == `number` && typeof t == `number` && typeof n == `number` ? H(e, t, n) : Ca(e)(e, t)
}
var Oa = 5;
function ka(e, t, n) {
    let r = Math.max(t - Oa, 0);
    return Dr(n - e(r), t - r)
}
var W = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , Aa = .001;
function ja({duration: e=W.duration, bounce: t=W.bounce, velocity: n=W.velocity, mass: r=W.mass}) {
    let i, a;
    Oe(e <= Me(W.maxDuration), `Spring duration must be 10 seconds or less`);
    let o = 1 - t;
    o = Gt(W.minDamping, W.maxDamping, o),
    e = Gt(W.minDuration, W.maxDuration, Ne(e)),
    o < 1 ? (i = t => {
        let r = t * o
          , i = r * e
          , a = r - n
          , s = Pa(t, o)
          , c = Math.exp(-i);
        return Aa - a / s * c
    }
    ,
    a = t => {
        let r = t * o * e
          , a = r * n + n
          , s = o ** 2 * t ** 2 * e
          , c = Math.exp(-r)
          , l = Pa(t ** 2, o);
        return (-i(t) + Aa > 0 ? -1 : 1) * ((a - s) * c) / l
    }
    ) : (i = t => -.001 + Math.exp(-t * e) * ((t - n) * e + 1),
    a = t => Math.exp(-t * e) * ((n - t) * (e * e)));
    let s = 5 / e
      , c = Na(i, a, s);
    if (e = Me(e),
    isNaN(c))
        return {
            stiffness: W.stiffness,
            damping: W.damping,
            duration: e
        };
    {
        let t = c ** 2 * r;
        return {
            stiffness: t,
            damping: o * 2 * Math.sqrt(r * t),
            duration: e
        }
    }
}
var Ma = 12;
function Na(e, t, n) {
    let r = n;
    for (let n = 1; n < Ma; n++)
        r -= e(r) / t(r);
    return r
}
function Pa(e, t) {
    return e * Math.sqrt(1 - t * t)
}
var Fa = [`duration`, `bounce`]
  , Ia = [`stiffness`, `damping`, `mass`];
function La(e, t) {
    return t.some(t => e[t] !== void 0)
}
function Ra(e) {
    let t = {
        velocity: W.velocity,
        stiffness: W.stiffness,
        damping: W.damping,
        mass: W.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!La(e, Ia) && La(e, Fa))
        if (e.visualDuration) {
            let n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , a = 2 * Gt(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: W.mass,
                stiffness: i,
                damping: a
            }
        } else {
            let n = ja(e);
            t = {
                ...t,
                ...n,
                mass: W.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function za(e=W.visualDuration, t=W.bounce) {
    let n = typeof e == `object` ? e : {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    }
      , {restSpeed: r, restDelta: i} = n
      , a = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , s = {
        done: !1,
        value: a
    }
      , {stiffness: c, damping: l, mass: u, duration: d, velocity: f, isResolvedFromDuration: p} = Ra({
        ...n,
        velocity: -Ne(n.velocity || 0)
    })
      , m = f || 0
      , h = l / (2 * Math.sqrt(c * u))
      , g = o - a
      , _ = Ne(Math.sqrt(c / u))
      , v = Math.abs(g) < 5;
    r ||= v ? W.restSpeed.granular : W.restSpeed.default,
    i ||= v ? W.restDelta.granular : W.restDelta.default;
    let y;
    if (h < 1) {
        let e = Pa(_, h);
        y = t => o - Math.exp(-h * _ * t) * ((m + h * _ * g) / e * Math.sin(e * t) + g * Math.cos(e * t))
    } else if (h === 1)
        y = e => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
    else {
        let e = _ * Math.sqrt(h * h - 1);
        y = t => {
            let n = Math.exp(-h * _ * t)
              , r = Math.min(e * t, 300);
            return o - n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r)) / e
        }
    }
    let b = {
        calculatedDuration: p && d || null,
        next: e => {
            let t = y(e);
            if (p)
                s.done = e >= d;
            else {
                let n = 0;
                h < 1 && (n = e === 0 ? Me(m) : ka(y, e, t));
                let a = Math.abs(n) <= r
                  , c = Math.abs(o - t) <= i;
                s.done = a && c
            }
            return s.value = s.done ? o : t,
            s
        }
        ,
        toString: () => {
            let e = Math.min(Gn(b), Wn)
              , t = Qn(t => b.next(e * t).value, e, 30);
            return e + `ms ` + t
        }
    };
    return b
}
function Ba({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: a=500, modifyTarget: o, min: s, max: c, restDelta: l=.5, restSpeed: u}) {
    let d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , p = e => s !== void 0 && e < s || c !== void 0 && e > c
      , m = e => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c
      , h = n * t
      , g = d + h
      , _ = o === void 0 ? g : o(g);
    _ !== g && (h = _ - d);
    let v = e => -h * Math.exp(-e / r), y = e => _ + v(e), b = e => {
        let t = v(e)
          , n = y(e);
        f.done = Math.abs(t) <= l,
        f.value = f.done ? _ : n
    }
    , x, S, C = e => {
        p(f.value) && (x = e,
        S = za({
            keyframes: [f.value, m(f.value)],
            velocity: ka(y, e, f.value),
            damping: i,
            stiffness: a,
            restDelta: l,
            restSpeed: u
        }))
    }
    ;
    return C(0),
    {
        calculatedDuration: null,
        next: e => {
            let t = !1;
            return !S && x === void 0 && (t = !0,
            b(e),
            C(e)),
            x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e),
            f)
        }
    }
}
var Va = Ur(.42, 0, 1, 1)
  , Ha = Ur(0, 0, .58, 1)
  , Ua = Ur(.42, 0, .58, 1)
  , Wa = e => Array.isArray(e) && typeof e[0] != `number`
  , Ga = {
    linear: De,
    easeIn: Va,
    easeInOut: Ua,
    easeOut: Ha,
    circIn: Xr,
    circInOut: Qr,
    circOut: Zr,
    backIn: qr,
    backInOut: Jr,
    backOut: Kr,
    anticipate: Yr
}
  , Ka = e => {
    if (Jn(e)) {
        ke(e.length === 4, `Cubic bezier arrays must contain four numerical values.`);
        let[t,n,r,i] = e;
        return Ur(t, n, r, i)
    } else if (typeof e == `string`)
        return ke(Ga[e] !== void 0, `Invalid easing type '${e}'`),
        Ga[e];
    return e
}
;
function qa(e, t, n) {
    let r = []
      , i = n || Da
      , a = e.length - 1;
    for (let n = 0; n < a; n++) {
        let a = i(e[n], e[n + 1]);
        t && (a = ya(Array.isArray(t) ? t[n] || De : t, a)),
        r.push(a)
    }
    return r
}
function Ja(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    let a = e.length;
    if (ke(a === t.length, `Both input and output ranges must be the same length`),
    a === 1)
        return () => t[0];
    if (a === 2 && t[0] === t[1])
        return () => t[1];
    let o = e[0] === e[1];
    e[0] > e[a - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    let s = qa(t, r, i)
      , c = s.length
      , l = n => {
        if (o && n < e[0])
            return t[0];
        let r = 0;
        if (c > 1)
            for (; r < e.length - 2 && !(n < e[r + 1]); r++)
                ;
        let i = je(e[r], e[r + 1], n);
        return s[r](i)
    }
    ;
    return n ? t => l(Gt(e[0], e[a - 1], t)) : l
}
function Ya(e, t) {
    let n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        let i = je(0, t, r);
        e.push(H(n, 1, i))
    }
}
function Xa(e) {
    let t = [0];
    return Ya(t, e.length - 1),
    t
}
function Za(e, t) {
    return e.map(e => e * t)
}
function Qa(e, t) {
    return e.map( () => t || Ua).splice(0, e.length - 1)
}
function $a({duration: e=300, keyframes: t, times: n, ease: r=`easeInOut`}) {
    let i = Wa(r) ? r.map(Ka) : Ka(r)
      , a = {
        done: !1,
        value: t[0]
    }
      , o = Ja(Za(n && n.length === t.length ? n : Xa(t), e), t, {
        ease: Array.isArray(i) ? i : Qa(t, i)
    });
    return {
        calculatedDuration: e,
        next: t => (a.value = o(t),
        a.done = t >= e,
        a)
    }
}
var eo = e => {
    let t = ({timestamp: t}) => e(t);
    return {
        start: () => I.update(t, !0),
        stop: () => ze(t),
        now: () => Be.isProcessing ? Be.timestamp : Cr.now()
    }
}
  , to = {
    decay: Ba,
    inertia: Ba,
    tween: $a,
    keyframes: $a,
    spring: za
}
  , no = e => e / 100
  , ro = class extends la {
    constructor(e) {
        super(e),
        this.holdTime = null,
        this.cancelTime = null,
        this.currentTime = 0,
        this.playbackSpeed = 1,
        this.pendingPlayState = `running`,
        this.startTime = null,
        this.state = `idle`,
        this.stop = () => {
            if (this.resolver.cancel(),
            this.isStopped = !0,
            this.state === `idle`)
                return;
            this.teardown();
            let {onStop: e} = this.options;
            e && e()
        }
        ;
        let {name: t, motionValue: n, element: r, keyframes: i} = this.options
          , a = r?.KeyframeResolver || B
          , o = (e, t) => this.onKeyframesResolved(e, t);
        this.resolver = new a(i,o,t,n,r),
        this.resolver.scheduleResolve()
    }
    flatten() {
        super.flatten(),
        this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes))
    }
    initPlayback(e) {
        let {type: t=`keyframes`, repeat: n=0, repeatDelay: r=0, repeatType: i, velocity: a=0} = this.options, o = Kn(t) ? t : to[t] || $a, s, c;
        o !== $a && typeof e[0] != `number` && (s = ya(no, Da(e[0], e[1])),
        e = [0, 100]);
        let l = o({
            ...this.options,
            keyframes: e
        });
        i === `mirror` && (c = o({
            ...this.options,
            keyframes: [...e].reverse(),
            velocity: -a
        })),
        l.calculatedDuration === null && (l.calculatedDuration = Gn(l));
        let {calculatedDuration: u} = l
          , d = u + r
          , f = d * (n + 1) - r;
        return {
            generator: l,
            mirroredGenerator: c,
            mapPercentToKeyframes: s,
            calculatedDuration: u,
            resolvedDuration: d,
            totalDuration: f
        }
    }
    onPostResolved() {
        let {autoplay: e=!0} = this.options;
        this.play(),
        this.pendingPlayState === `paused` || !e ? this.pause() : this.state = this.pendingPlayState
    }
    tick(e, t=!1) {
        let {resolved: n} = this;
        if (!n) {
            let {keyframes: e} = this.options;
            return {
                done: !0,
                value: e[e.length - 1]
            }
        }
        let {finalKeyframe: r, generator: i, mirroredGenerator: a, mapPercentToKeyframes: o, keyframes: s, calculatedDuration: c, totalDuration: l, resolvedDuration: u} = n;
        if (this.startTime === null)
            return i.next(0);
        let {delay: d, repeat: f, repeatType: p, repeatDelay: m, onUpdate: h} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - l / this.speed, this.startTime)),
        t ? this.currentTime = e : this.holdTime === null ? this.currentTime = Math.round(e - this.startTime) * this.speed : this.currentTime = this.holdTime;
        let g = this.currentTime - d * (this.speed >= 0 ? 1 : -1)
          , _ = this.speed >= 0 ? g < 0 : g > l;
        this.currentTime = Math.max(g, 0),
        this.state === `finished` && this.holdTime === null && (this.currentTime = l);
        let v = this.currentTime
          , y = i;
        if (f) {
            let e = Math.min(this.currentTime, l) / u
              , t = Math.floor(e)
              , n = e % 1;
            !n && e >= 1 && (n = 1),
            n === 1 && t--,
            t = Math.min(t, f + 1),
            t % 2 && (p === `reverse` ? (n = 1 - n,
            m && (n -= m / u)) : p === `mirror` && (y = a)),
            v = Gt(0, 1, n) * u
        }
        let b = _ ? {
            done: !1,
            value: s[0]
        } : y.next(v);
        o && (b.value = o(b.value));
        let {done: x} = b;
        !_ && c !== null && (x = this.speed >= 0 ? this.currentTime >= l : this.currentTime <= 0);
        let S = this.holdTime === null && (this.state === `finished` || this.state === `running` && x);
        return S && r !== void 0 && (b.value = sa(s, this.options, r)),
        h && h(b.value),
        S && this.finish(),
        b
    }
    get duration() {
        let {resolved: e} = this;
        return e ? Ne(e.calculatedDuration) : 0
    }
    get time() {
        return Ne(this.currentTime)
    }
    set time(e) {
        e = Me(e),
        this.currentTime = e,
        this.holdTime !== null || this.speed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.speed)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(e) {
        let t = this.playbackSpeed !== e;
        this.playbackSpeed = e,
        t && (this.time = Ne(this.currentTime))
    }
    play() {
        if (this.resolver.isScheduled || this.resolver.resume(),
        !this._resolved) {
            this.pendingPlayState = `running`;
            return
        }
        if (this.isStopped)
            return;
        let {driver: e=eo, onPlay: t, startTime: n} = this.options;
        this.driver ||= e(e => this.tick(e)),
        t && t();
        let r = this.driver.now();
        this.holdTime === null ? this.startTime ? this.state === `finished` && (this.startTime = r) : this.startTime = n ?? this.calcStartTime() : this.startTime = r - this.holdTime,
        this.state === `finished` && this.updateFinishedPromise(),
        this.cancelTime = this.startTime,
        this.holdTime = null,
        this.state = `running`,
        this.driver.start()
    }
    pause() {
        if (!this._resolved) {
            this.pendingPlayState = `paused`;
            return
        }
        this.state = `paused`,
        this.holdTime = this.currentTime ?? 0
    }
    complete() {
        this.state !== `running` && this.play(),
        this.pendingPlayState = this.state = `finished`,
        this.holdTime = null
    }
    finish() {
        this.teardown(),
        this.state = `finished`;
        let {onComplete: e} = this.options;
        e && e()
    }
    cancel() {
        this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise()
    }
    teardown() {
        this.state = `idle`,
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        this.startTime = this.cancelTime = null,
        this.resolver.cancel()
    }
    stopDriver() {
        this.driver &&= (this.driver.stop(),
        void 0)
    }
    sample(e) {
        return this.startTime = 0,
        this.tick(e, !0)
    }
}
;
function io(e) {
    return new ro(e)
}
var ao = new Set([`opacity`, `clipPath`, `filter`, `transform`]);
function oo(e, t, n, {delay: r=0, duration: i=300, repeat: a=0, repeatType: o=`loop`, ease: s=`easeInOut`, times: c}={}) {
    let l = {
        [t]: n
    };
    c && (l.offset = c);
    let u = nr(s, i);
    return Array.isArray(u) && (l.easing = u),
    e.animate(l, {
        delay: r,
        duration: i,
        easing: Array.isArray(u) ? `linear` : u,
        fill: `both`,
        iterations: a + 1,
        direction: o === `reverse` ? `alternate` : `normal`
    })
}
var so = Ae( () => Object.hasOwnProperty.call(Element.prototype, `animate`))
  , co = 10
  , lo = 2e4;
function uo(e) {
    return Kn(e.type) || e.type === `spring` || !$n(e.ease)
}
function fo(e, t) {
    let n = new ro({
        ...t,
        keyframes: e,
        repeat: 0,
        delay: 0,
        isGenerator: !0
    })
      , r = {
        done: !1,
        value: e[0]
    }
      , i = []
      , a = 0;
    for (; !r.done && a < lo; )
        r = n.sample(a),
        i.push(r.value),
        a += co;
    return {
        times: void 0,
        keyframes: i,
        duration: a - co,
        ease: `linear`
    }
}
var po = {
    anticipate: Yr,
    backInOut: Jr,
    circInOut: Qr
};
function mo(e) {
    return e in po
}
var ho = class extends la {
    constructor(e) {
        super(e);
        let {name: t, motionValue: n, element: r, keyframes: i} = this.options;
        this.resolver = new na(i, (e, t) => this.onKeyframesResolved(e, t),t,n,r),
        this.resolver.scheduleResolve()
    }
    initPlayback(e, t) {
        let {duration: n=300, times: r, ease: i, type: a, motionValue: o, name: s, startTime: c} = this.options;
        if (!o.owner || !o.owner.current)
            return !1;
        if (typeof i == `string` && Zn() && mo(i) && (i = po[i]),
        uo(this.options)) {
            let {onComplete: t, onUpdate: o, motionValue: s, element: c, ...l} = this.options
              , u = fo(e, l);
            e = u.keyframes,
            e.length === 1 && (e[1] = e[0]),
            n = u.duration,
            r = u.times,
            i = u.ease,
            a = `keyframes`
        }
        let l = oo(o.owner.current, s, e, {
            ...this.options,
            duration: n,
            times: r,
            ease: i
        });
        return l.startTime = c ?? this.calcStartTime(),
        this.pendingTimeline ? (qn(l, this.pendingTimeline),
        this.pendingTimeline = void 0) : l.onfinish = () => {
            let {onComplete: n} = this.options;
            o.set(sa(e, this.options, t)),
            n && n(),
            this.cancel(),
            this.resolveFinishedPromise()
        }
        ,
        {
            animation: l,
            duration: n,
            times: r,
            type: a,
            ease: i,
            keyframes: e
        }
    }
    get duration() {
        let {resolved: e} = this;
        if (!e)
            return 0;
        let {duration: t} = e;
        return Ne(t)
    }
    get time() {
        let {resolved: e} = this;
        if (!e)
            return 0;
        let {animation: t} = e;
        return Ne(t.currentTime || 0)
    }
    set time(e) {
        let {resolved: t} = this;
        if (!t)
            return;
        let {animation: n} = t;
        n.currentTime = Me(e)
    }
    get speed() {
        let {resolved: e} = this;
        if (!e)
            return 1;
        let {animation: t} = e;
        return t.playbackRate
    }
    set speed(e) {
        let {resolved: t} = this;
        if (!t)
            return;
        let {animation: n} = t;
        n.playbackRate = e
    }
    get state() {
        let {resolved: e} = this;
        if (!e)
            return `idle`;
        let {animation: t} = e;
        return t.playState
    }
    get startTime() {
        let {resolved: e} = this;
        if (!e)
            return null;
        let {animation: t} = e;
        return t.startTime
    }
    attachTimeline(e) {
        if (!this._resolved)
            this.pendingTimeline = e;
        else {
            let {resolved: t} = this;
            if (!t)
                return De;
            let {animation: n} = t;
            qn(n, e)
        }
        return De
    }
    play() {
        if (this.isStopped)
            return;
        let {resolved: e} = this;
        if (!e)
            return;
        let {animation: t} = e;
        t.playState === `finished` && this.updateFinishedPromise(),
        t.play()
    }
    pause() {
        let {resolved: e} = this;
        if (!e)
            return;
        let {animation: t} = e;
        t.pause()
    }
    stop() {
        if (this.resolver.cancel(),
        this.isStopped = !0,
        this.state === `idle`)
            return;
        this.resolveFinishedPromise(),
        this.updateFinishedPromise();
        let {resolved: e} = this;
        if (!e)
            return;
        let {animation: t, keyframes: n, duration: r, type: i, ease: a, times: o} = e;
        if (t.playState === `idle` || t.playState === `finished`)
            return;
        if (this.time) {
            let {motionValue: e, onUpdate: t, onComplete: s, element: c, ...l} = this.options
              , u = new ro({
                ...l,
                keyframes: n,
                duration: r,
                type: i,
                ease: a,
                times: o,
                isGenerator: !0
            })
              , d = Me(this.time);
            e.setWithVelocity(u.sample(d - co).value, u.sample(d).value, co)
        }
        let {onStop: s} = this.options;
        s && s(),
        this.cancel()
    }
    complete() {
        let {resolved: e} = this;
        e && e.animation.finish()
    }
    cancel() {
        let {resolved: e} = this;
        e && e.animation.cancel()
    }
    static supports(e) {
        let {motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o} = e;
        if (!t || !t.owner || !(t.owner.current instanceof HTMLElement))
            return !1;
        let {onUpdate: s, transformTemplate: c} = t.owner.getProps();
        return so() && n && ao.has(n) && !s && !c && !r && i !== `mirror` && a !== 0 && o !== `inertia`
    }
}
  , go = {
    type: `spring`,
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , _o = e => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , vo = {
    type: `keyframes`,
    duration: .8
}
  , yo = {
    type: `keyframes`,
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , G = (e, {keyframes: t}) => t.length > 2 ? vo : zt.has(e) ? e.startsWith(`scale`) ? _o(t[1]) : go : yo;
function bo({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: a, repeatType: o, repeatDelay: s, from: c, elapsed: l, ...u}) {
    return !!Object.keys(u).length
}
var xo = (e, t, n, r={}, i, a) => o => {
    let s = Un(r, e) || {}
      , c = s.delay || r.delay || 0
      , {elapsed: l=0} = r;
    l -= Me(c);
    let u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: `easeOut`,
        velocity: t.getVelocity(),
        ...s,
        delay: -l,
        onUpdate: e => {
            t.set(e),
            s.onUpdate && s.onUpdate(e)
        }
        ,
        onComplete: () => {
            o(),
            s.onComplete && s.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: a ? void 0 : i
    };
    bo(s) || (u = {
        ...u,
        ...G(e, u)
    }),
    u.duration &&= Me(u.duration),
    u.repeatDelay &&= Me(u.repeatDelay),
    u.from !== void 0 && (u.keyframes[0] = u.from);
    let d = !1;
    if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (u.duration = 0,
    u.delay === 0 && (d = !0)),
    (Rr.current || Pe.skipAnimations) && (d = !0,
    u.duration = 0,
    u.delay = 0),
    d && !a && t.get() !== void 0) {
        let e = sa(u.keyframes, s);
        if (e !== void 0)
            return I.update( () => {
                u.onUpdate(e),
                u.onComplete()
            }
            ),
            new Hn([])
    }
    return !a && ho.supports(u) ? new ho(u) : new ro(u)
}
;
function So({protectedKeys: e, needsAnimating: t}, n) {
    let r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Co(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: a=e.getDefaultTransition(), transitionEnd: o, ...s} = t;
    r && (a = r);
    let c = []
      , l = i && e.animationState && e.animationState.getState()[i];
    for (let t in s) {
        let r = e.getValue(t, e.latestValues[t] ?? null)
          , i = s[t];
        if (i === void 0 || l && So(l, t))
            continue;
        let o = {
            delay: n,
            ...Un(a || {}, t)
        }
          , u = !1;
        if (window.MotionHandoffAnimation) {
            let n = Lr(e);
            if (n) {
                let e = window.MotionHandoffAnimation(n, t, I);
                e !== null && (o.startTime = e,
                u = !0)
            }
        }
        Ir(e, t),
        r.start(xo(t, r, i, e.shouldReduceMotion && br.has(t) ? {
            type: !1
        } : o, e, u));
        let d = r.animation;
        d && c.push(d)
    }
    return o && Promise.all(c).then( () => {
        I.update( () => {
            o && Pr(e, o)
        }
        )
    }
    ),
    c
}
function wo(e, t, n={}) {
    let r = zn(e, t, n.type === `exit` ? e.presenceContext?.custom : void 0)
      , {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    let a = r ? () => Promise.all(Co(e, r, n)) : () => Promise.resolve()
      , o = e.variantChildren && e.variantChildren.size ? (r=0) => {
        let {delayChildren: a=0, staggerChildren: o, staggerDirection: s} = i;
        return To(e, t, a + r, o, s, n)
    }
    : () => Promise.resolve()
      , {when: s} = i;
    if (s) {
        let[e,t] = s === `beforeChildren` ? [a, o] : [o, a];
        return e().then( () => t())
    } else
        return Promise.all([a(), o(n.delay)])
}
function To(e, t, n=0, r=0, i=1, a) {
    let o = []
      , s = (e.variantChildren.size - 1) * r
      , c = i === 1 ? (e=0) => e * r : (e=0) => s - e * r;
    return Array.from(e.variantChildren).sort(Eo).forEach( (e, r) => {
        e.notify(`AnimationStart`, t),
        o.push(wo(e, t, {
            ...a,
            delay: n + c(r)
        }).then( () => e.notify(`AnimationComplete`, t)))
    }
    ),
    Promise.all(o)
}
function Eo(e, t) {
    return e.sortNodePosition(t)
}
function Do(e, t, n={}) {
    e.notify(`AnimationStart`, t);
    let r;
    if (Array.isArray(t)) {
        let i = t.map(t => wo(e, t, n));
        r = Promise.all(i)
    } else if (typeof t == `string`)
        r = wo(e, t, n);
    else {
        let i = typeof t == `function` ? zn(e, t, n.custom) : t;
        r = Promise.all(Co(e, i, n))
    }
    return r.then( () => {
        e.notify(`AnimationComplete`, t)
    }
    )
}
var Oo = at.length;
function ko(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        let t = e.parent && ko(e.parent) || {};
        return e.props.initial !== void 0 && (t.initial = e.props.initial),
        t
    }
    let t = {};
    for (let n = 0; n < Oo; n++) {
        let r = at[n]
          , i = e.props[r];
        (nt(i) || i === !1) && (t[r] = i)
    }
    return t
}
var Ao = [...it].reverse()
  , jo = it.length;
function Mo(e) {
    return t => Promise.all(t.map( ({animation: t, options: n}) => Do(e, t, n)))
}
function No(e) {
    let t = Mo(e)
      , n = Io()
      , r = !0
      , i = t => (n, r) => {
        let i = zn(e, r, t === `exit` ? e.presenceContext?.custom : void 0);
        if (i) {
            let {transition: e, transitionEnd: t, ...r} = i;
            n = {
                ...n,
                ...r,
                ...t
            }
        }
        return n
    }
    ;
    function a(n) {
        t = n(e)
    }
    function o(a) {
        let {props: o} = e
          , s = ko(e.parent) || {}
          , c = []
          , l = new Set
          , u = {}
          , d = 1 / 0;
        for (let t = 0; t < jo; t++) {
            let f = Ao[t]
              , p = n[f]
              , m = o[f] === void 0 ? s[f] : o[f]
              , h = nt(m)
              , g = f === a ? p.isActive : null;
            g === !1 && (d = t);
            let _ = m === s[f] && m !== o[f] && h;
            if (_ && r && e.manuallyAnimateOnMount && (_ = !1),
            p.protectedKeys = {
                ...u
            },
            !p.isActive && g === null || !m && !p.prevProp || rt(m) || typeof m == `boolean`)
                continue;
            let v = Po(p.prevProp, m)
              , y = v || f === a && p.isActive && !_ && h || t > d && h
              , b = !1
              , x = Array.isArray(m) ? m : [m]
              , S = x.reduce(i(f), {});
            g === !1 && (S = {});
            let {prevResolvedValues: C={}} = p
              , w = {
                ...C,
                ...S
            }
              , T = t => {
                y = !0,
                l.has(t) && (b = !0,
                l.delete(t)),
                p.needsAnimating[t] = !0;
                let n = e.getValue(t);
                n && (n.liveStyle = !1)
            }
            ;
            for (let e in w) {
                let t = S[e]
                  , n = C[e];
                if (u.hasOwnProperty(e))
                    continue;
                let r = !1;
                r = At(t) && At(n) ? !Rn(t, n) : t !== n,
                r ? t == null ? l.add(e) : T(e) : t !== void 0 && l.has(e) ? T(e) : p.protectedKeys[e] = !0
            }
            p.prevProp = m,
            p.prevResolvedValues = S,
            p.isActive && (u = {
                ...u,
                ...S
            }),
            r && e.blockInitialAnimation && (y = !1),
            y && (!(_ && v) || b) && c.push(...x.map(e => ({
                animation: e,
                options: {
                    type: f
                }
            })))
        }
        if (l.size) {
            let t = {};
            l.forEach(n => {
                let r = e.getBaseTarget(n)
                  , i = e.getValue(n);
                i && (i.liveStyle = !0),
                t[n] = r ?? null
            }
            ),
            c.push({
                animation: t
            })
        }
        let f = !!c.length;
        return r && (o.initial === !1 || o.initial === o.animate) && !e.manuallyAnimateOnMount && (f = !1),
        r = !1,
        f ? t(c) : Promise.resolve()
    }
    function s(t, r) {
        var i;
        if (n[t].isActive === r)
            return Promise.resolve();
        (i = e.variantChildren) == null || i.forEach(e => e.animationState?.setActive(t, r)),
        n[t].isActive = r;
        let a = o(t);
        for (let e in n)
            n[e].protectedKeys = {};
        return a
    }
    return {
        animateChanges: o,
        setActive: s,
        setAnimateFunction: a,
        getState: () => n,
        reset: () => {
            n = Io(),
            r = !0
        }
    }
}
function Po(e, t) {
    return typeof t == `string` ? t !== e : Array.isArray(t) ? !Rn(t, e) : !1
}
function Fo(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Io() {
    return {
        animate: Fo(!0),
        whileInView: Fo(),
        whileHover: Fo(),
        whileTap: Fo(),
        whileDrag: Fo(),
        whileFocus: Fo(),
        exit: Fo()
    }
}
var Lo = class {
    constructor(e) {
        this.isMounted = !1,
        this.node = e
    }
    update() {}
}
  , Ro = class extends Lo {
    constructor(e) {
        super(e),
        e.animationState ||= No(e)
    }
    updateAnimationControlsSubscription() {
        let {animate: e} = this.node.getProps();
        rt(e) && (this.unmountControls = e.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        let {animate: e} = this.node.getProps()
          , {animate: t} = this.node.prevProps || {};
        e !== t && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var e;
        this.node.animationState.reset(),
        (e = this.unmountControls) == null || e.call(this)
    }
}
  , zo = 0
  , Bo = {
    animation: {
        Feature: Ro
    },
    exit: {
        Feature: class extends Lo {
            constructor() {
                super(...arguments),
                this.id = zo++
            }
            update() {
                if (!this.node.presenceContext)
                    return;
                let {isPresent: e, onExitComplete: t} = this.node.presenceContext
                  , {isPresent: n} = this.node.prevPresenceContext || {};
                if (!this.node.animationState || e === n)
                    return;
                let r = this.node.animationState.setActive(`exit`, !e);
                t && !e && r.then( () => t(this.id))
            }
            mount() {
                let {register: e} = this.node.presenceContext || {};
                e && (this.unmount = e(this.id))
            }
            unmount() {}
        }
    }
};
function Vo(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
function Ho(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
var Uo = e => t => ur(t) && e(t, Ho(t));
function Wo(e, t, n, r) {
    return Vo(e, t, Uo(n), r)
}
var Go = (e, t) => Math.abs(e - t);
function Ko(e, t) {
    let n = Go(e.x, t.x)
      , r = Go(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
var qo = class {
    constructor(e, t, {transformPagePoint: n, contextWindow: r, dragSnapToOrigin: i=!1}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            let e = Xo(this.lastMoveEventInfo, this.history)
              , t = this.startEvent !== null
              , n = Ko(e.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!t && !n)
                return;
            let {point: r} = e
              , {timestamp: i} = Be;
            this.history.push({
                ...r,
                timestamp: i
            });
            let {onStart: a, onMove: o} = this.handlers;
            t || (a && a(this.lastMoveEvent, e),
            this.startEvent = this.lastMoveEvent),
            o && o(this.lastMoveEvent, e)
        }
        ,
        this.handlePointerMove = (e, t) => {
            this.lastMoveEvent = e,
            this.lastMoveEventInfo = Jo(t, this.transformPagePoint),
            I.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (e, t) => {
            this.end();
            let {onEnd: n, onSessionEnd: r, resumeAnimation: i} = this.handlers;
            if (this.dragSnapToOrigin && i && i(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            let a = Xo(e.type === `pointercancel` ? this.lastMoveEventInfo : Jo(t, this.transformPagePoint), this.history);
            this.startEvent && n && n(e, a),
            r && r(e, a)
        }
        ,
        !ur(e))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = t,
        this.transformPagePoint = n,
        this.contextWindow = r || window;
        let a = Jo(Ho(e), this.transformPagePoint)
          , {point: o} = a
          , {timestamp: s} = Be;
        this.history = [{
            ...o,
            timestamp: s
        }];
        let {onSessionStart: c} = t;
        c && c(e, Xo(a, this.history)),
        this.removeListeners = ya(Wo(this.contextWindow, `pointermove`, this.handlePointerMove), Wo(this.contextWindow, `pointerup`, this.handlePointerUp), Wo(this.contextWindow, `pointercancel`, this.handlePointerUp))
    }
    updateHandlers(e) {
        this.handlers = e
    }
    end() {
        this.removeListeners && this.removeListeners(),
        ze(this.updatePoint)
    }
}
;
function Jo(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Yo(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function Xo({point: e}, t) {
    return {
        point: e,
        delta: Yo(e, Qo(t)),
        offset: Yo(e, Zo(t)),
        velocity: $o(t, .1)
    }
}
function Zo(e) {
    return e[0]
}
function Qo(e) {
    return e[e.length - 1]
}
function $o(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null
      , i = Qo(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > Me(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    let a = Ne(i.timestamp - r.timestamp);
    if (a === 0)
        return {
            x: 0,
            y: 0
        };
    let o = {
        x: (i.x - r.x) / a,
        y: (i.y - r.y) / a
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
var es = .9999
  , ts = 1.0001
  , ns = -.01
  , rs = .01;
function is(e) {
    return e.max - e.min
}
function as(e, t, n) {
    return Math.abs(e - t) <= n
}
function os(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = H(t.min, t.max, e.origin),
    e.scale = is(n) / is(t),
    e.translate = H(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= es && e.scale <= ts || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= ns && e.translate <= rs || isNaN(e.translate)) && (e.translate = 0)
}
function ss(e, t, n, r) {
    os(e.x, t.x, n.x, r ? r.originX : void 0),
    os(e.y, t.y, n.y, r ? r.originY : void 0)
}
function cs(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + is(t)
}
function ls(e, t, n) {
    cs(e.x, t.x, n.x),
    cs(e.y, t.y, n.y)
}
function us(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + is(t)
}
function ds(e, t, n) {
    us(e.x, t.x, n.x),
    us(e.y, t.y, n.y)
}
function fs(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? H(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? H(n, e, r.max) : Math.min(e, n)),
    e
}
function ps(e, t, n) {
    return {
        min: t === void 0 ? void 0 : e.min + t,
        max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
    }
}
function ms(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: ps(e.x, n, i),
        y: ps(e.y, t, r)
    }
}
function hs(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function gs(e, t) {
    return {
        x: hs(e.x, t.x),
        y: hs(e.y, t.y)
    }
}
function _s(e, t) {
    let n = .5
      , r = is(e)
      , i = is(t);
    return i > r ? n = je(t.min, t.max - r, e.min) : r > i && (n = je(e.min, e.max - i, t.min)),
    Gt(0, 1, n)
}
function vs(e, t) {
    let n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
var ys = .35;
function bs(e=ys) {
    return e === !1 ? e = 0 : e === !0 && (e = ys),
    {
        x: xs(e, `left`, `right`),
        y: xs(e, `top`, `bottom`)
    }
}
function xs(e, t, n) {
    return {
        min: Ss(e, t),
        max: Ss(e, n)
    }
}
function Ss(e, t) {
    return typeof e == `number` ? e : e[t] || 0
}
var Cs = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , ws = () => ({
    x: Cs(),
    y: Cs()
})
  , Ts = () => ({
    min: 0,
    max: 0
})
  , Es = () => ({
    x: Ts(),
    y: Ts()
});
function Ds(e) {
    return [e(`x`), e(`y`)]
}
function Os({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function ks({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function As(e, t) {
    if (!t)
        return e;
    let n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function js(e) {
    return e === void 0 || e === 1
}
function Ms({scale: e, scaleX: t, scaleY: n}) {
    return !js(e) || !js(t) || !js(n)
}
function Ns(e) {
    return Ms(e) || Ps(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function Ps(e) {
    return Fs(e.x) || Fs(e.y)
}
function Fs(e) {
    return e && e !== `0%`
}
function Is(e, t, n) {
    return n + t * (e - n)
}
function Ls(e, t, n, r, i) {
    return i !== void 0 && (e = Is(e, i, r)),
    Is(e, n, r) + t
}
function Rs(e, t=0, n=1, r, i) {
    e.min = Ls(e.min, t, n, r, i),
    e.max = Ls(e.max, t, n, r, i)
}
function zs(e, {x: t, y: n}) {
    Rs(e.x, t.translate, t.scale, t.originPoint),
    Rs(e.y, n.translate, n.scale, n.originPoint)
}
var Bs = .999999999999
  , Vs = 1.0000000000001;
function Hs(e, t, n, r=!1) {
    let i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let a, o;
    for (let s = 0; s < i; s++) {
        a = n[s],
        o = a.projectionDelta;
        let {visualElement: i} = a.options;
        i && i.props.style && i.props.style.display === `contents` || (r && a.options.layoutScroll && a.scroll && a !== a.root && Gs(e, {
            x: -a.scroll.offset.x,
            y: -a.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        zs(e, o)),
        r && Ns(a.latestValues) && Gs(e, a.latestValues))
    }
    t.x < Vs && t.x > Bs && (t.x = 1),
    t.y < Vs && t.y > Bs && (t.y = 1)
}
function Us(e, t) {
    e.min += t,
    e.max += t
}
function Ws(e, t, n, r, i=.5) {
    Rs(e, t, n, H(e.min, e.max, i), r)
}
function Gs(e, t) {
    Ws(e.x, t.x, t.scaleX, t.scale, t.originX),
    Ws(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function Ks(e, t) {
    return Os(As(e.getBoundingClientRect(), t))
}
function qs(e, t, n) {
    let r = Ks(e, n)
      , {scroll: i} = t;
    return i && (Us(r.x, i.offset.x),
    Us(r.y, i.offset.y)),
    r
}
var Js = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , Ys = new WeakMap
  , Xs = class {
    constructor(e) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Es(),
        this.visualElement = e
    }
    start(e, {snapToCursor: t=!1}={}) {
        let {presenceContext: n} = this.visualElement;
        if (n && n.isPresent === !1)
            return;
        let r = e => {
            let {dragSnapToOrigin: n} = this.getProps();
            n ? this.pauseAnimation() : this.stopAnimation(),
            t && this.snapToCursor(Ho(e).point)
        }
          , i = (e, t) => {
            let {drag: n, dragPropagation: r, onDragStart: i} = this.getProps();
            if (n && !r && (this.openDragLock && this.openDragLock(),
            this.openDragLock = yr(n),
            !this.openDragLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Ds(e => {
                let t = this.getAxisMotionValue(e).get() || 0;
                if (Zt.test(t)) {
                    let {projection: n} = this.visualElement;
                    if (n && n.layout) {
                        let r = n.layout.layoutBox[e];
                        r && (t = is(r) * (parseFloat(t) / 100))
                    }
                }
                this.originPoint[e] = t
            }
            ),
            i && I.postRender( () => i(e, t)),
            Ir(this.visualElement, `transform`);
            let {animationState: a} = this.visualElement;
            a && a.setActive(`whileDrag`, !0)
        }
          , a = (e, t) => {
            let {dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a} = this.getProps();
            if (!n && !this.openDragLock)
                return;
            let {offset: o} = t;
            if (r && this.currentDirection === null) {
                this.currentDirection = Qs(o),
                this.currentDirection !== null && i && i(this.currentDirection);
                return
            }
            this.updateAxis(`x`, t.point, o),
            this.updateAxis(`y`, t.point, o),
            this.visualElement.render(),
            a && a(e, t)
        }
          , o = (e, t) => this.stop(e, t)
          , s = () => Ds(e => this.getAnimationState(e) === `paused` && this.getAxisMotionValue(e).animation?.play())
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new qo(e,{
            onSessionStart: r,
            onStart: i,
            onMove: a,
            onSessionEnd: o,
            resumeAnimation: s
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            contextWindow: Js(this.visualElement)
        })
    }
    stop(e, t) {
        let n = this.isDragging;
        if (this.cancel(),
        !n)
            return;
        let {velocity: r} = t;
        this.startAnimation(r);
        let {onDragEnd: i} = this.getProps();
        i && I.postRender( () => i(e, t))
    }
    cancel() {
        this.isDragging = !1;
        let {projection: e, animationState: t} = this.visualElement;
        e && (e.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        let {dragPropagation: n} = this.getProps();
        !n && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        t && t.setActive(`whileDrag`, !1)
    }
    updateAxis(e, t, n) {
        let {drag: r} = this.getProps();
        if (!n || !Zs(e, r, this.currentDirection))
            return;
        let i = this.getAxisMotionValue(e)
          , a = this.originPoint[e] + n[e];
        this.constraints && this.constraints[e] && (a = fs(a, this.constraints[e], this.elastic[e])),
        i.set(a)
    }
    resolveConstraints() {
        let {dragConstraints: e, dragElastic: t} = this.getProps()
          , n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout
          , r = this.constraints;
        e && ft(e) ? this.constraints ||= this.resolveRefConstraints() : e && n ? this.constraints = ms(n.layoutBox, e) : this.constraints = !1,
        this.elastic = bs(t),
        r !== this.constraints && n && this.constraints && !this.hasMutatedConstraints && Ds(e => {
            this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = vs(n.layoutBox[e], this.constraints[e]))
        }
        )
    }
    resolveRefConstraints() {
        let {dragConstraints: e, onMeasureDragConstraints: t} = this.getProps();
        if (!e || !ft(e))
            return !1;
        let n = e.current;
        ke(n !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
        let {projection: r} = this.visualElement;
        if (!r || !r.layout)
            return !1;
        let i = qs(n, r.root, this.visualElement.getTransformPagePoint())
          , a = gs(r.layout.layoutBox, i);
        if (t) {
            let e = t(ks(a));
            this.hasMutatedConstraints = !!e,
            e && (a = Os(e))
        }
        return a
    }
    startAnimation(e) {
        let {drag: t, dragMomentum: n, dragElastic: r, dragTransition: i, dragSnapToOrigin: a, onDragTransitionEnd: o} = this.getProps()
          , s = this.constraints || {}
          , c = Ds(o => {
            if (!Zs(o, t, this.currentDirection))
                return;
            let c = s && s[o] || {};
            a && (c = {
                min: 0,
                max: 0
            });
            let l = r ? 200 : 1e6
              , u = r ? 40 : 1e7
              , d = {
                type: `inertia`,
                velocity: n ? e[o] : 0,
                bounceStiffness: l,
                bounceDamping: u,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...c
            };
            return this.startAxisValueAnimation(o, d)
        }
        );
        return Promise.all(c).then(o)
    }
    startAxisValueAnimation(e, t) {
        let n = this.getAxisMotionValue(e);
        return Ir(this.visualElement, e),
        n.start(xo(e, n, 0, t, this.visualElement, !1))
    }
    stopAnimation() {
        Ds(e => this.getAxisMotionValue(e).stop())
    }
    pauseAnimation() {
        Ds(e => this.getAxisMotionValue(e).animation?.pause())
    }
    getAnimationState(e) {
        return this.getAxisMotionValue(e).animation?.state
    }
    getAxisMotionValue(e) {
        let t = `_drag${e.toUpperCase()}`
          , n = this.visualElement.getProps();
        return n[t] || this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0)
    }
    snapToCursor(e) {
        Ds(t => {
            let {drag: n} = this.getProps();
            if (!Zs(t, n, this.currentDirection))
                return;
            let {projection: r} = this.visualElement
              , i = this.getAxisMotionValue(t);
            if (r && r.layout) {
                let {min: n, max: a} = r.layout.layoutBox[t];
                i.set(e[t] - H(n, a, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        let {drag: e, dragConstraints: t} = this.getProps()
          , {projection: n} = this.visualElement;
        if (!ft(t) || !n || !this.constraints)
            return;
        this.stopAnimation();
        let r = {
            x: 0,
            y: 0
        };
        Ds(e => {
            let t = this.getAxisMotionValue(e);
            if (t && this.constraints !== !1) {
                let n = t.get();
                r[e] = _s({
                    min: n,
                    max: n
                }, this.constraints[e])
            }
        }
        );
        let {transformTemplate: i} = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, ``) : `none`,
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        this.resolveConstraints(),
        Ds(t => {
            if (!Zs(t, e, null))
                return;
            let n = this.getAxisMotionValue(t)
              , {min: i, max: a} = this.constraints[t];
            n.set(H(i, a, r[t]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        Ys.set(this.visualElement, this);
        let e = this.visualElement.current
          , t = Wo(e, `pointerdown`, e => {
            let {drag: t, dragListener: n=!0} = this.getProps();
            t && n && this.start(e)
        }
        )
          , n = () => {
            let {dragConstraints: e} = this.getProps();
            ft(e) && e.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: r} = this.visualElement
          , i = r.addEventListener(`measure`, n);
        r && !r.layout && (r.root && r.root.updateScroll(),
        r.updateLayout()),
        I.read(n);
        let a = Vo(window, `resize`, () => this.scalePositionWithinConstraints())
          , o = r.addEventListener(`didUpdate`, ( ({delta: e, hasLayoutChanged: t}) => {
            this.isDragging && t && (Ds(t => {
                let n = this.getAxisMotionValue(t);
                n && (this.originPoint[t] += e[t].translate,
                n.set(n.get() + e[t].translate))
            }
            ),
            this.visualElement.render())
        }
        ));
        return () => {
            a(),
            t(),
            i(),
            o && o()
        }
    }
    getProps() {
        let e = this.visualElement.getProps()
          , {drag: t=!1, dragDirectionLock: n=!1, dragPropagation: r=!1, dragConstraints: i=!1, dragElastic: a=ys, dragMomentum: o=!0} = e;
        return {
            ...e,
            drag: t,
            dragDirectionLock: n,
            dragPropagation: r,
            dragConstraints: i,
            dragElastic: a,
            dragMomentum: o
        }
    }
}
;
function Zs(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function Qs(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = `y` : Math.abs(e.x) > t && (n = `x`),
    n
}
var $s = class extends Lo {
    constructor(e) {
        super(e),
        this.removeGroupControls = De,
        this.removeListeners = De,
        this.controls = new Xs(e)
    }
    mount() {
        let {dragControls: e} = this.node.getProps();
        e && (this.removeGroupControls = e.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || De
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
  , ec = e => (t, n) => {
    e && I.postRender( () => e(t, n))
}
  , tc = class extends Lo {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = De
    }
    onPointerDown(e) {
        this.session = new qo(e,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Js(this.node)
        })
    }
    createPanHandlers() {
        let {onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r} = this.node.getProps();
        return {
            onSessionStart: ec(e),
            onStart: ec(t),
            onMove: n,
            onEnd: (e, t) => {
                delete this.session,
                r && I.postRender( () => r(e, t))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Wo(this.node.current, `pointerdown`, e => this.onPointerDown(e))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
  , nc = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function rc(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
var ic = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == `string`)
            if (R.test(e))
                e = parseFloat(e);
            else
                return e;
        return `${rc(e, t.target.x)}% ${rc(e, t.target.y)}%`
    }
}
  , ac = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        let r = e
          , i = Ei.parse(e);
        if (i.length > 5)
            return r;
        let a = Ei.createTransformer(e)
          , o = typeof i[0] == `number` ? 0 : 1
          , s = n.x.scale * t.x
          , c = n.y.scale * t.y;
        i[0 + o] /= s,
        i[1 + o] /= c;
        let l = H(s, c, .5);
        return typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
    }
}
  , oc = class extends S.Component {
    componentDidMount() {
        let {visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r} = this.props
          , {projection: i} = e;
        Cn(cc),
        i && (t.group && t.group.add(i),
        n && n.register && r && n.register(i),
        i.root.didUpdate(),
        i.addEventListener(`animationComplete`, () => {
            this.safeToRemove()
        }
        ),
        i.setOptions({
            ...i.options,
            onExitComplete: () => this.safeToRemove()
        })),
        nc.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(e) {
        let {layoutDependency: t, visualElement: n, drag: r, isPresent: i} = this.props
          , a = n.projection;
        return a ? (a.isPresent = i,
        r || e.layoutDependency !== t || t === void 0 ? a.willUpdate() : this.safeToRemove(),
        e.isPresent !== i && (i ? a.promote() : a.relegate() || I.postRender( () => {
            let e = a.getStack();
            (!e || !e.members.length) && this.safeToRemove()
        }
        )),
        null) : null
    }
    componentDidUpdate() {
        let {projection: e} = this.props.visualElement;
        e && (e.root.didUpdate(),
        gt.postRender( () => {
            !e.currentAnimation && e.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        let {visualElement: e, layoutGroup: t, switchLayoutGroup: n} = this.props
          , {projection: r} = e;
        r && (r.scheduleCheckAfterUnmount(),
        t && t.group && t.group.remove(r),
        n && n.deregister && n.deregister(r))
    }
    safeToRemove() {
        let {safeToRemove: e} = this.props;
        e && e()
    }
    render() {
        return null
    }
}
;
function sc(e) {
    let[t,n] = xe()
      , r = (0,
    S.useContext)(pe);
    return (0,
    F.jsx)(oc, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: (0,
        S.useContext)(vt),
        isPresent: t,
        safeToRemove: n
    })
}
var cc = {
    borderRadius: {
        ...ic,
        applyTo: [`borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomLeftRadius`, `borderBottomRightRadius`]
    },
    borderTopLeftRadius: ic,
    borderTopRightRadius: ic,
    borderBottomLeftRadius: ic,
    borderBottomRightRadius: ic,
    boxShadow: ac
};
function lc(e, t, n) {
    let r = Nt(e) ? e : Mr(e);
    return r.start(xo(``, r, t, n)),
    r.animation
}
function uc(e) {
    return e instanceof SVGElement && e.tagName !== `svg`
}
var dc = (e, t) => e.depth - t.depth
  , fc = class {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(e) {
        wr(this.children, e),
        this.isDirty = !0
    }
    remove(e) {
        Tr(this.children, e),
        this.isDirty = !0
    }
    forEach(e) {
        this.isDirty && this.children.sort(dc),
        this.isDirty = !1,
        this.children.forEach(e)
    }
}
;
function pc(e, t) {
    let n = Cr.now()
      , r = ({timestamp: i}) => {
        let a = i - n;
        a >= t && (ze(r),
        e(a - t))
    }
    ;
    return I.read(r, !0),
    () => ze(r)
}
var mc = [`TopLeft`, `TopRight`, `BottomLeft`, `BottomRight`]
  , hc = mc.length
  , gc = e => typeof e == `string` ? parseFloat(e) : e
  , _c = e => typeof e == `number` || R.test(e);
function K(e, t, n, r, i, a) {
    i ? (e.opacity = H(0, n.opacity === void 0 ? 1 : n.opacity, yc(r)),
    e.opacityExit = H(t.opacity === void 0 ? 1 : t.opacity, 0, bc(r))) : a && (e.opacity = H(t.opacity === void 0 ? 1 : t.opacity, n.opacity === void 0 ? 1 : n.opacity, r));
    for (let i = 0; i < hc; i++) {
        let a = `border${mc[i]}Radius`
          , o = vc(t, a)
          , s = vc(n, a);
        o === void 0 && s === void 0 || (o ||= 0,
        s ||= 0,
        o === 0 || s === 0 || _c(o) === _c(s) ? (e[a] = Math.max(H(gc(o), gc(s), r), 0),
        (Zt.test(s) || Zt.test(o)) && (e[a] += `%`)) : e[a] = s)
    }
    (t.rotate || n.rotate) && (e.rotate = H(t.rotate || 0, n.rotate || 0, r))
}
function vc(e, t) {
    return e[t] === void 0 ? e.borderRadius : e[t]
}
var yc = xc(0, .5, Zr)
  , bc = xc(.5, .95, De);
function xc(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(je(e, t, r))
}
function Sc(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Cc(e, t) {
    Sc(e.x, t.x),
    Sc(e.y, t.y)
}
function wc(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
function Tc(e, t, n, r, i) {
    return e -= t,
    e = Is(e, 1 / n, r),
    i !== void 0 && (e = Is(e, 1 / i, r)),
    e
}
function Ec(e, t=0, n=1, r=.5, i, a=e, o=e) {
    if (Zt.test(t) && (t = parseFloat(t),
    t = H(o.min, o.max, t / 100) - o.min),
    typeof t != `number`)
        return;
    let s = H(a.min, a.max, r);
    e === a && (s -= t),
    e.min = Tc(e.min, t, n, s, i),
    e.max = Tc(e.max, t, n, s, i)
}
function Dc(e, t, [n,r,i], a, o) {
    Ec(e, t[n], t[r], t[i], t.scale, a, o)
}
var Oc = [`x`, `scaleX`, `originX`]
  , kc = [`y`, `scaleY`, `originY`];
function Ac(e, t, n, r) {
    Dc(e.x, t, Oc, n ? n.x : void 0, r ? r.x : void 0),
    Dc(e.y, t, kc, n ? n.y : void 0, r ? r.y : void 0)
}
function jc(e) {
    return e.translate === 0 && e.scale === 1
}
function Mc(e) {
    return jc(e.x) && jc(e.y)
}
function Nc(e, t) {
    return e.min === t.min && e.max === t.max
}
function Pc(e, t) {
    return Nc(e.x, t.x) && Nc(e.y, t.y)
}
function Fc(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function Ic(e, t) {
    return Fc(e.x, t.x) && Fc(e.y, t.y)
}
function Lc(e) {
    return is(e.x) / is(e.y)
}
function Rc(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
var zc = class {
    constructor() {
        this.members = []
    }
    add(e) {
        wr(this.members, e),
        e.scheduleRender()
    }
    remove(e) {
        if (Tr(this.members, e),
        e === this.prevLead && (this.prevLead = void 0),
        e === this.lead) {
            let e = this.members[this.members.length - 1];
            e && this.promote(e)
        }
    }
    relegate(e) {
        let t = this.members.findIndex(t => e === t);
        if (t === 0)
            return !1;
        let n;
        for (let e = t; e >= 0; e--) {
            let t = this.members[e];
            if (t.isPresent !== !1) {
                n = t;
                break
            }
        }
        return n ? (this.promote(n),
        !0) : !1
    }
    promote(e, t) {
        let n = this.lead;
        if (e !== n && (this.prevLead = n,
        this.lead = e,
        e.show(),
        n)) {
            n.instance && n.scheduleRender(),
            e.scheduleRender(),
            e.resumeFrom = n,
            t && (e.resumeFrom.preserveOpacity = !0),
            n.snapshot && (e.snapshot = n.snapshot,
            e.snapshot.latestValues = n.animationValues || n.latestValues),
            e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
            let {crossfade: r} = e.options;
            r === !1 && n.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(e => {
            let {options: t, resumingFrom: n} = e;
            t.onExitComplete && t.onExitComplete(),
            n && n.options.onExitComplete && n.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(e => {
            e.instance && e.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
;
function Bc(e, t, n) {
    let r = ``
      , i = e.x.translate / t.x
      , a = e.y.translate / t.y
      , o = n?.z || 0;
    if ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        let {transformPerspective: e, rotate: t, rotateX: i, rotateY: a, skewX: o, skewY: s} = n;
        e && (r = `perspective(${e}px) ${r}`),
        t && (r += `rotate(${t}deg) `),
        i && (r += `rotateX(${i}deg) `),
        a && (r += `rotateY(${a}deg) `),
        o && (r += `skewX(${o}deg) `),
        s && (r += `skewY(${s}deg) `)
    }
    let s = e.x.scale * t.x
      , c = e.y.scale * t.y;
    return (s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`),
    r || `none`
}
var Vc = {
    type: `projectionFrame`,
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
}
  , Hc = typeof window < `u` && window.MotionDebug !== void 0
  , Uc = [``, `X`, `Y`, `Z`]
  , Wc = {
    visibility: `hidden`
}
  , Gc = 1e3
  , Kc = 0;
function q(e, t, n, r) {
    let {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function qc(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    let {visualElement: t} = e.options;
    if (!t)
        return;
    let n = Lr(t);
    if (window.MotionHasOptimisedAnimation(n, `transform`)) {
        let {layout: t, layoutId: r} = e.options;
        window.MotionCancelOptimisedAnimation(n, `transform`, I, !(t || r))
    }
    let {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && qc(r)
}
function Jc({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(e={}, n=t?.()) {
            this.id = Kc++,
            this.animationId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                Hc && (Vc.totalNodes = Vc.resolvedTargetDeltas = Vc.recalculatedProjection = 0),
                this.nodes.forEach(Zc),
                this.nodes.forEach(il),
                this.nodes.forEach(al),
                this.nodes.forEach(Qc),
                Hc && window.MotionDebug.record(Vc)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = e,
            this.root = n ? n.root || n : this,
            this.path = n ? [...n.path, n] : [],
            this.parent = n,
            this.depth = n ? n.depth + 1 : 0;
            for (let e = 0; e < this.path.length; e++)
                this.path[e].shouldResetTransform = !0;
            this.root === this && (this.nodes = new fc)
        }
        addEventListener(e, t) {
            return this.eventHandlers.has(e) || this.eventHandlers.set(e, new Er),
            this.eventHandlers.get(e).add(t)
        }
        notifyListeners(e, ...t) {
            let n = this.eventHandlers.get(e);
            n && n.notify(...t)
        }
        hasListeners(e) {
            return this.eventHandlers.has(e)
        }
        mount(t, n=this.root.hasTreeAnimated) {
            if (this.instance)
                return;
            this.isSVG = uc(t),
            this.instance = t;
            let {layoutId: r, layout: i, visualElement: a} = this.options;
            if (a && !a.current && a.mount(t),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            n && (i || r) && (this.isLayoutDirty = !0),
            e) {
                let n, r = () => this.root.updateBlockedByResize = !1;
                e(t, () => {
                    this.root.updateBlockedByResize = !0,
                    n && n(),
                    n = pc(r, 250),
                    nc.hasAnimatedSinceResize && (nc.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(rl))
                }
                )
            }
            r && this.root.registerSharedNode(r, this),
            this.options.animate !== !1 && a && (r || i) && this.addEventListener(`didUpdate`, ({delta: e, hasLayoutChanged: t, hasRelativeTargetChanged: n, layout: r}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                let i = this.options.transition || a.getDefaultTransition() || fl
                  , {onLayoutAnimationStart: o, onLayoutAnimationComplete: s} = a.getProps()
                  , c = !this.targetLayout || !Ic(this.targetLayout, r) || n
                  , l = !t && n;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || l || t && (c || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(e, l);
                    let t = {
                        ...Un(i, `layout`),
                        onPlay: o,
                        onComplete: s
                    };
                    (a.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0,
                    t.type = !1),
                    this.startAnimation(t)
                } else
                    t || rl(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = r
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            let e = this.getStack();
            e && e.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            ze(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(ol),
            this.animationId++)
        }
        getTransformTemplate() {
            let {visualElement: e} = this.options;
            return e && e.getProps().transformTemplate
        }
        willUpdate(e=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && qc(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let e = 0; e < this.path.length; e++) {
                let t = this.path[e];
                t.shouldResetTransform = !0,
                t.updateScroll(`snapshot`),
                t.options.layoutRoot && t.willUpdate(!1)
            }
            let {layoutId: t, layout: n} = this.options;
            if (t === void 0 && !n)
                return;
            let r = this.getTransformTemplate();
            this.prevTransformTemplateValue = r ? r(this.latestValues, ``) : void 0,
            this.updateSnapshot(),
            e && this.notifyListeners(`willUpdate`)
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(el);
                return
            }
            this.isUpdating || this.nodes.forEach(tl),
            this.isUpdating = !1,
            this.nodes.forEach(nl),
            this.nodes.forEach(Yc),
            this.nodes.forEach(Xc),
            this.clearAllSnapshots();
            let e = Cr.now();
            Be.delta = Gt(0, 1e3 / 60, e - Be.timestamp),
            Be.timestamp = e,
            Be.isProcessing = !0,
            Ve.update.process(Be),
            Ve.preRender.process(Be),
            Ve.render.process(Be),
            Be.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            gt.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach($c),
            this.sharedNodes.forEach(sl)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            I.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            I.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let e = 0; e < this.path.length; e++)
                    this.path[e].updateScroll();
            let e = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = Es(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners(`measure`, this.layout.layoutBox);
            let {visualElement: t} = this.options;
            t && t.notify(`LayoutMeasure`, this.layout.layoutBox, e ? e.layoutBox : void 0)
        }
        updateScroll(e=`measure`) {
            let t = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1),
            t) {
                let t = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: e,
                    isRoot: t,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : t
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , t = this.projectionDelta && !Mc(this.projectionDelta)
              , n = this.getTransformTemplate()
              , r = n ? n(this.latestValues, ``) : void 0
              , a = r !== this.prevTransformTemplateValue;
            e && (t || Ns(this.latestValues) || a) && (i(this.instance, r),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(e=!0) {
            let t = this.measurePageBox()
              , n = this.removeElementScroll(t);
            return e && (n = this.removeTransform(n)),
            gl(n),
            {
                animationId: this.root.animationId,
                measuredBox: t,
                layoutBox: n,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            let {visualElement: e} = this.options;
            if (!e)
                return Es();
            let t = e.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(vl))) {
                let {scroll: e} = this.root;
                e && (Us(t.x, e.offset.x),
                Us(t.y, e.offset.y))
            }
            return t
        }
        removeElementScroll(e) {
            let t = Es();
            if (Cc(t, e),
            this.scroll?.wasRoot)
                return t;
            for (let n = 0; n < this.path.length; n++) {
                let r = this.path[n]
                  , {scroll: i, options: a} = r;
                r !== this.root && i && a.layoutScroll && (i.wasRoot && Cc(t, e),
                Us(t.x, i.offset.x),
                Us(t.y, i.offset.y))
            }
            return t
        }
        applyTransform(e, t=!1) {
            let n = Es();
            Cc(n, e);
            for (let e = 0; e < this.path.length; e++) {
                let r = this.path[e];
                !t && r.options.layoutScroll && r.scroll && r !== r.root && Gs(n, {
                    x: -r.scroll.offset.x,
                    y: -r.scroll.offset.y
                }),
                Ns(r.latestValues) && Gs(n, r.latestValues)
            }
            return Ns(this.latestValues) && Gs(n, this.latestValues),
            n
        }
        removeTransform(e) {
            let t = Es();
            Cc(t, e);
            for (let e = 0; e < this.path.length; e++) {
                let n = this.path[e];
                if (!n.instance || !Ns(n.latestValues))
                    continue;
                Ms(n.latestValues) && n.updateSnapshot();
                let r = Es();
                Cc(r, n.measurePageBox()),
                Ac(t, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, r)
            }
            return Ns(this.latestValues) && Ac(t, this.latestValues),
            t
        }
        setTargetDelta(e) {
            this.targetDelta = e,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(e) {
            this.options = {
                ...this.options,
                ...e,
                crossfade: e.crossfade === void 0 ? !0 : e.crossfade
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Be.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(e=!1) {
            let t = this.getLead();
            this.isProjectionDirty ||= t.isProjectionDirty,
            this.isTransformDirty ||= t.isTransformDirty,
            this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
            let n = !!this.resumingFrom || this !== t;
            if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            let {layout: r, layoutId: i} = this.options;
            if (!(!this.layout || !(r || i))) {
                if (this.resolvedRelativeTargetAt = Be.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    let e = this.getClosestProjectingParent();
                    e && e.layout && this.animationProgress !== 1 ? (this.relativeParent = e,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = Es(),
                    this.relativeTargetOrigin = Es(),
                    ds(this.relativeTargetOrigin, this.layout.layoutBox, e.layout.layoutBox),
                    Cc(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = Es(),
                    this.targetWithTransforms = Es()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    ls(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Cc(this.target, this.layout.layoutBox),
                    zs(this.target, this.targetDelta)) : Cc(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        let e = this.getClosestProjectingParent();
                        e && !!e.resumingFrom == !!this.resumingFrom && !e.options.layoutScroll && e.target && this.animationProgress !== 1 ? (this.relativeParent = e,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = Es(),
                        this.relativeTargetOrigin = Es(),
                        ds(this.relativeTargetOrigin, this.target, e.target),
                        Cc(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    Hc && Vc.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Ms(this.parent.latestValues) || Ps(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            let e = this.getLead()
              , t = !!this.resumingFrom || this !== e
              , n = !0;
            if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
            t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1),
            this.resolvedRelativeTargetAt === Be.timestamp && (n = !1),
            n)
                return;
            let {layout: r, layoutId: i} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(r || i))
                return;
            Cc(this.layoutCorrected, this.layout.layoutBox);
            let a = this.treeScale.x
              , o = this.treeScale.y;
            Hs(this.layoutCorrected, this.treeScale, this.path, t),
            e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox,
            e.targetWithTransforms = Es());
            let {target: s} = e;
            if (!s) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (wc(this.prevProjectionDelta.x, this.projectionDelta.x),
            wc(this.prevProjectionDelta.y, this.projectionDelta.y)),
            ss(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
            (this.treeScale.x !== a || this.treeScale.y !== o || !Rc(this.projectionDelta.x, this.prevProjectionDelta.x) || !Rc(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
            Hc && Vc.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(e=!0) {
            var t;
            if ((t = this.options.visualElement) == null || t.scheduleRender(),
            e) {
                let e = this.getStack();
                e && e.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = ws(),
            this.projectionDelta = ws(),
            this.projectionDeltaWithTransform = ws()
        }
        setAnimationOrigin(e, t=!1) {
            let n = this.snapshot
              , r = n ? n.latestValues : {}
              , i = {
                ...this.latestValues
            }
              , a = ws();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !t;
            let o = Es()
              , s = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0)
              , c = this.getStack()
              , l = !c || c.members.length <= 1
              , u = !!(s && !l && this.options.crossfade === !0 && !this.path.some(dl));
            this.animationProgress = 0;
            let d;
            this.mixTargetDelta = t => {
                let n = t / 1e3;
                cl(a.x, e.x, n),
                cl(a.y, e.y, n),
                this.setTargetDelta(a),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ds(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                ul(this.relativeTarget, this.relativeTargetOrigin, o, n),
                d && Pc(this.relativeTarget, d) && (this.isProjectionDirty = !1),
                d ||= Es(),
                Cc(d, this.relativeTarget)),
                s && (this.animationValues = i,
                K(i, r, this.latestValues, n, u, l)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = n
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(e) {
            this.notifyListeners(`animationStart`),
            this.currentAnimation && this.currentAnimation.stop(),
            this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
            this.pendingAnimation &&= (ze(this.pendingAnimation),
            void 0),
            this.pendingAnimation = I.update( () => {
                nc.hasAnimatedSinceResize = !0,
                this.currentAnimation = lc(0, Gc, {
                    ...e,
                    onUpdate: t => {
                        this.mixTargetDelta(t),
                        e.onUpdate && e.onUpdate(t)
                    }
                    ,
                    onComplete: () => {
                        e.onComplete && e.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            let e = this.getStack();
            e && e.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners(`animationComplete`)
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Gc),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            let e = this.getLead()
              , {targetWithTransforms: t, target: n, layout: r, latestValues: i} = e;
            if (!(!t || !n || !r)) {
                if (this !== e && this.layout && r && _l(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
                    n = this.target || Es();
                    let t = is(this.layout.layoutBox.x);
                    n.x.min = e.target.x.min,
                    n.x.max = n.x.min + t;
                    let r = is(this.layout.layoutBox.y);
                    n.y.min = e.target.y.min,
                    n.y.max = n.y.min + r
                }
                Cc(t, n),
                Gs(t, i),
                ss(this.projectionDeltaWithTransform, this.layoutCorrected, t, i)
            }
        }
        registerSharedNode(e, t) {
            this.sharedNodes.has(e) || this.sharedNodes.set(e, new zc),
            this.sharedNodes.get(e).add(t);
            let n = t.options.initialPromotionConfig;
            t.promote({
                transition: n ? n.transition : void 0,
                preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
            })
        }
        isLead() {
            let e = this.getStack();
            return e ? e.lead === this : !0
        }
        getLead() {
            let {layoutId: e} = this.options;
            return e && this.getStack()?.lead || this
        }
        getPrevLead() {
            let {layoutId: e} = this.options;
            return e ? this.getStack()?.prevLead : void 0
        }
        getStack() {
            let {layoutId: e} = this.options;
            if (e)
                return this.root.sharedNodes.get(e)
        }
        promote({needsReset: e, transition: t, preserveFollowOpacity: n}={}) {
            let r = this.getStack();
            r && r.promote(this, n),
            e && (this.projectionDelta = void 0,
            this.needsReset = !0),
            t && this.setOptions({
                transition: t
            })
        }
        relegate() {
            let e = this.getStack();
            return e ? e.relegate(this) : !1
        }
        resetSkewAndRotation() {
            let {visualElement: e} = this.options;
            if (!e)
                return;
            let t = !1
              , {latestValues: n} = e;
            if ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0),
            !t)
                return;
            let r = {};
            n.z && q(`z`, e, r, this.animationValues);
            for (let t = 0; t < Uc.length; t++)
                q(`rotate${Uc[t]}`, e, r, this.animationValues),
                q(`skew${Uc[t]}`, e, r, this.animationValues);
            e.render();
            for (let t in r)
                e.setStaticValue(t, r[t]),
                this.animationValues && (this.animationValues[t] = r[t]);
            e.scheduleRender()
        }
        getProjectionStyles(e) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible)
                return Wc;
            let t = {
                visibility: ``
            }
              , n = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                t.opacity = ``,
                t.pointerEvents = Pt(e?.pointerEvents) || ``,
                t.transform = n ? n(this.latestValues, ``) : `none`,
                t;
            let r = this.getLead();
            if (!this.projectionDelta || !this.layout || !r.target) {
                let t = {};
                return this.options.layoutId && (t.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity,
                t.pointerEvents = Pt(e?.pointerEvents) || ``),
                this.hasProjected && !Ns(this.latestValues) && (t.transform = n ? n({}, ``) : `none`,
                this.hasProjected = !1),
                t
            }
            let i = r.animationValues || r.latestValues;
            this.applyTransformsToTarget(),
            t.transform = Bc(this.projectionDeltaWithTransform, this.treeScale, i),
            n && (t.transform = n(i, t.transform));
            let {x: a, y: o} = this.projectionDelta;
            t.transformOrigin = `${a.origin * 100}% ${o.origin * 100}% 0`,
            r.animationValues ? t.opacity = r === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : t.opacity = r === this ? i.opacity === void 0 ? `` : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
            for (let e in Sn) {
                if (i[e] === void 0)
                    continue;
                let {correct: n, applyTo: a} = Sn[e]
                  , o = t.transform === `none` ? i[e] : n(i[e], r);
                if (a) {
                    let e = a.length;
                    for (let n = 0; n < e; n++)
                        t[a[n]] = o
                } else
                    t[e] = o
            }
            return this.options.layoutId && (t.pointerEvents = r === this ? Pt(e?.pointerEvents) || `` : `none`),
            t
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(e => e.currentAnimation?.stop()),
            this.root.nodes.forEach(el),
            this.root.sharedNodes.clear()
        }
    }
}
function Yc(e) {
    e.updateLayout()
}
function Xc(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
        let {layoutBox: n, measuredBox: r} = e.layout
          , {animationType: i} = e.options
          , a = t.source !== e.layout.source;
        i === `size` ? Ds(e => {
            let r = a ? t.measuredBox[e] : t.layoutBox[e]
              , i = is(r);
            r.min = n[e].min,
            r.max = r.min + i
        }
        ) : _l(i, t.layoutBox, n) && Ds(r => {
            let i = a ? t.measuredBox[r] : t.layoutBox[r]
              , o = is(n[r]);
            i.max = i.min + o,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[r].max = e.relativeTarget[r].min + o)
        }
        );
        let o = ws();
        ss(o, n, t.layoutBox);
        let s = ws();
        a ? ss(s, e.applyTransform(r, !0), t.measuredBox) : ss(s, n, t.layoutBox);
        let c = !Mc(o)
          , l = !1;
        if (!e.resumeFrom) {
            let r = e.getClosestProjectingParent();
            if (r && !r.resumeFrom) {
                let {snapshot: i, layout: a} = r;
                if (i && a) {
                    let o = Es();
                    ds(o, t.layoutBox, i.layoutBox);
                    let s = Es();
                    ds(s, n, a.layoutBox),
                    Ic(o, s) || (l = !0),
                    r.options.layoutRoot && (e.relativeTarget = s,
                    e.relativeTargetOrigin = o,
                    e.relativeParent = r)
                }
            }
        }
        e.notifyListeners(`didUpdate`, {
            layout: n,
            snapshot: t,
            delta: s,
            layoutDelta: o,
            hasLayoutChanged: c,
            hasRelativeTargetChanged: l
        })
    } else if (e.isLead()) {
        let {onExitComplete: t} = e.options;
        t && t()
    }
    e.options.transition = void 0
}
function Zc(e) {
    Hc && Vc.totalNodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty),
    e.isTransformDirty ||= e.parent.isTransformDirty)
}
function Qc(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function $c(e) {
    e.clearSnapshot()
}
function el(e) {
    e.clearMeasurements()
}
function tl(e) {
    e.isLayoutDirty = !1
}
function nl(e) {
    let {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform()
}
function rl(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function il(e) {
    e.resolveTargetDelta()
}
function al(e) {
    e.calcProjection()
}
function ol(e) {
    e.resetSkewAndRotation()
}
function sl(e) {
    e.removeLeadSnapshot()
}
function cl(e, t, n) {
    e.translate = H(t.translate, 0, n),
    e.scale = H(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function ll(e, t, n, r) {
    e.min = H(t.min, n.min, r),
    e.max = H(t.max, n.max, r)
}
function ul(e, t, n, r) {
    ll(e.x, t.x, n.x, r),
    ll(e.y, t.y, n.y, r)
}
function dl(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
var fl = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , pl = e => typeof navigator < `u` && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , ml = pl(`applewebkit/`) && !pl(`chrome/`) ? Math.round : De;
function hl(e) {
    e.min = ml(e.min),
    e.max = ml(e.max)
}
function gl(e) {
    hl(e.x),
    hl(e.y)
}
function _l(e, t, n) {
    return e === `position` || e === `preserve-aspect` && !as(Lc(t), Lc(n), .2)
}
function vl(e) {
    return e !== e.root && e.scroll?.wasRoot
}
var yl = Jc({
    attachResizeListener: (e, t) => Vo(e, `resize`, t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , bl = {
    current: void 0
}
  , xl = Jc({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!bl.current) {
            let e = new yl({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            bl.current = e
        }
        return bl.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t === void 0 ? `none` : t
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === `fixed`
})
  , Sl = {
    pan: {
        Feature: tc
    },
    drag: {
        Feature: $s,
        ProjectionNode: xl,
        MeasureLayout: sc
    }
};
function Cl(e, t, n) {
    let {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive(`whileHover`, n === `Start`);
    let i = r[`onHover` + n];
    i && I.postRender( () => i(t, Ho(t)))
}
var wl = class extends Lo {
    mount() {
        let {current: e} = this.node;
        e && (this.unmount = cr(e, e => (Cl(this.node, e, `Start`),
        e => Cl(this.node, e, `End`))))
    }
    unmount() {}
}
  , Tl = class extends Lo {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let e = !1;
        try {
            e = this.node.current.matches(`:focus-visible`)
        } catch {
            e = !0
        }
        !e || !this.node.animationState || (this.node.animationState.setActive(`whileFocus`, !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive(`whileFocus`, !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = ya(Vo(this.node.current, `focus`, () => this.onFocus()), Vo(this.node.current, `blur`, () => this.onBlur()))
    }
    unmount() {}
}
;
function El(e, t, n) {
    let {props: r} = e;
    e.animationState && r.whileTap && e.animationState.setActive(`whileTap`, n === `Start`);
    let i = r[`onTap` + (n === `End` ? `` : n)];
    i && I.postRender( () => i(t, Ho(t)))
}
var Dl = class extends Lo {
    mount() {
        let {current: e} = this.node;
        e && (this.unmount = vr(e, e => (El(this.node, e, `Start`),
        (e, {success: t}) => El(this.node, e, t ? `End` : `Cancel`)), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
  , Ol = new WeakMap
  , kl = new WeakMap
  , Al = e => {
    let t = Ol.get(e.target);
    t && t(e)
}
  , jl = e => {
    e.forEach(Al)
}
;
function Ml({root: e, ...t}) {
    let n = e || document;
    kl.has(n) || kl.set(n, {});
    let r = kl.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(jl,{
        root: e,
        ...t
    })),
    r[i]
}
function Nl(e, t, n) {
    let r = Ml(t);
    return Ol.set(e, n),
    r.observe(e),
    () => {
        Ol.delete(e),
        r.unobserve(e)
    }
}
var Pl = {
    some: 0,
    all: 1
}
  , Fl = class extends Lo {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        let {viewport: e={}} = this.node.getProps()
          , {root: t, margin: n, amount: r=`some`, once: i} = e
          , a = {
            root: t ? t.current : void 0,
            rootMargin: n,
            threshold: typeof r == `number` ? r : Pl[r]
        };
        return Nl(this.node.current, a, e => {
            let {isIntersecting: t} = e;
            if (this.isInView === t || (this.isInView = t,
            i && !t && this.hasEnteredView))
                return;
            t && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive(`whileInView`, t);
            let {onViewportEnter: n, onViewportLeave: r} = this.node.getProps()
              , a = t ? n : r;
            a && a(e)
        }
        )
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > `u`)
            return;
        let {props: e, prevProps: t} = this.node;
        [`amount`, `margin`, `root`].some(Il(e, t)) && this.startObserver()
    }
    unmount() {}
}
;
function Il({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
var Ll = {
    inView: {
        Feature: Fl
    },
    tap: {
        Feature: Dl
    },
    focus: {
        Feature: Tl
    },
    hover: {
        Feature: wl
    }
}
  , Rl = {
    layout: {
        ProjectionNode: xl,
        MeasureLayout: sc
    }
}
  , zl = {
    current: null
}
  , Bl = {
    current: !1
};
function Vl() {
    if (Bl.current = !0,
    we)
        if (window.matchMedia) {
            let e = window.matchMedia(`(prefers-reduced-motion)`)
              , t = () => zl.current = e.matches;
            e.addListener(t),
            t()
        } else
            zl.current = !1
}
var Hl = [...ea, fi, Ei]
  , Ul = e => Hl.find($i(e))
  , Wl = new WeakMap;
function Gl(e, t, n) {
    for (let r in t) {
        let i = t[r]
          , a = n[r];
        if (Nt(i))
            e.addValue(r, i);
        else if (Nt(a))
            e.addValue(r, Mr(i, {
                owner: e
            }));
        else if (a !== i)
            if (e.hasValue(r)) {
                let t = e.getValue(r);
                t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i)
            } else {
                let t = e.getStaticValue(r);
                e.addValue(r, Mr(t === void 0 ? i : t, {
                    owner: e
                }))
            }
    }
    for (let r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
var Kl = [`AnimationStart`, `AnimationComplete`, `Update`, `BeforeLayoutMeasure`, `LayoutMeasure`, `LayoutAnimationStart`, `LayoutAnimationComplete`]
  , ql = class {
    scrapeMotionValuesFromProps(e, t, n) {
        return {}
    }
    constructor({parent: e, props: t, presenceContext: n, reducedMotionConfig: r, blockInitialAnimation: i, visualState: a}, o={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = B,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify(`Update`, this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            let e = Cr.now();
            this.renderScheduledAt < e && (this.renderScheduledAt = e,
            I.render(this.render, !1, !0))
        }
        ;
        let {latestValues: s, renderState: c, onUpdate: l} = a;
        this.onUpdate = l,
        this.latestValues = s,
        this.baseTarget = {
            ...s
        },
        this.initialValues = t.initial ? {
            ...s
        } : {},
        this.renderState = c,
        this.parent = e,
        this.props = t,
        this.presenceContext = n,
        this.depth = e ? e.depth + 1 : 0,
        this.reducedMotionConfig = r,
        this.options = o,
        this.blockInitialAnimation = !!i,
        this.isControllingVariants = ot(t),
        this.isVariantNode = st(t),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(e && e.current);
        let {willChange: u, ...d} = this.scrapeMotionValuesFromProps(t, {}, this);
        for (let e in d) {
            let t = d[e];
            s[e] !== void 0 && Nt(t) && t.set(s[e], !1)
        }
    }
    mount(e) {
        this.current = e,
        Wl.set(e, this),
        this.projection && !this.projection.instance && this.projection.mount(e),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (e, t) => this.bindToMotionValue(t, e)),
        Bl.current || Vl(),
        this.shouldReduceMotion = this.reducedMotionConfig === `never` ? !1 : this.reducedMotionConfig === `always` ? !0 : zl.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        Wl.delete(this.current),
        this.projection && this.projection.unmount(),
        ze(this.notifyUpdate),
        ze(this.render),
        this.valueSubscriptions.forEach(e => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this);
        for (let e in this.events)
            this.events[e].clear();
        for (let e in this.features) {
            let t = this.features[e];
            t && (t.unmount(),
            t.isMounted = !1)
        }
        this.current = null
    }
    bindToMotionValue(e, t) {
        this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
        let n = zt.has(e), r = t.on(`change`, t => {
            this.latestValues[e] = t,
            this.props.onUpdate && I.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0)
        }
        ), i = t.on(`renderRequest`, this.scheduleRender), a;
        window.MotionCheckAppearSync && (a = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
            r(),
            i(),
            a && a(),
            t.owner && t.stop()
        }
        )
    }
    sortNodePosition(e) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current)
    }
    updateFeatures() {
        let e = `animation`;
        for (e in We) {
            let t = We[e];
            if (!t)
                continue;
            let {isEnabled: n, Feature: r} = t;
            if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)),
            this.features[e]) {
                let t = this.features[e];
                t.isMounted ? t.update() : (t.mount(),
                t.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Es()
    }
    getStaticValue(e) {
        return this.latestValues[e]
    }
    setStaticValue(e, t) {
        this.latestValues[e] = t
    }
    update(e, t) {
        (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = e,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = t;
        for (let t = 0; t < Kl.length; t++) {
            let n = Kl[t];
            this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](),
            delete this.propEventSubscriptions[n]);
            let r = e[`on` + n];
            r && (this.propEventSubscriptions[n] = this.on(n, r))
        }
        this.prevMotionValues = Gl(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue(),
        this.onUpdate && this.onUpdate(this)
    }
    getProps() {
        return this.props
    }
    getVariant(e) {
        return this.props.variants ? this.props.variants[e] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(e) {
        let t = this.getClosestVariantNode();
        if (t)
            return t.variantChildren && t.variantChildren.add(e),
            () => t.variantChildren.delete(e)
    }
    addValue(e, t) {
        let n = this.values.get(e);
        t !== n && (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        this.latestValues[e] = t.get())
    }
    removeValue(e) {
        this.values.delete(e);
        let t = this.valueSubscriptions.get(e);
        t && (t(),
        this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState)
    }
    hasValue(e) {
        return this.values.has(e)
    }
    getValue(e, t) {
        if (this.props.values && this.props.values[e])
            return this.props.values[e];
        let n = this.values.get(e);
        return n === void 0 && t !== void 0 && (n = Mr(t === null ? void 0 : t, {
            owner: this
        }),
        this.addValue(e, n)),
        n
    }
    readValue(e, t) {
        let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
        return n != null && (typeof n == `string` && (V(n) || $r(n)) ? n = parseFloat(n) : !Ul(n) && Ei.test(t) && (n = Ni(e, t)),
        this.setBaseTarget(e, Nt(n) ? n.get() : n)),
        Nt(n) ? n.get() : n
    }
    setBaseTarget(e, t) {
        this.baseTarget[e] = t
    }
    getBaseTarget(e) {
        let {initial: t} = this.props, n;
        if (typeof t == `string` || typeof t == `object`) {
            let r = kt(this.props, t, this.presenceContext?.custom);
            r && (n = r[e])
        }
        if (t && n !== void 0)
            return n;
        let r = this.getBaseTargetFromProps(this.props, e);
        return r !== void 0 && !Nt(r) ? r : this.initialValues[e] !== void 0 && n === void 0 ? void 0 : this.baseTarget[e]
    }
    on(e, t) {
        return this.events[e] || (this.events[e] = new Er),
        this.events[e].add(t)
    }
    notify(e, ...t) {
        this.events[e] && this.events[e].notify(...t)
    }
}
  , Jl = class extends ql {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = na
    }
    sortInstanceNodePosition(e, t) {
        return e.compareDocumentPosition(t) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(e, t) {
        return e.style ? e.style[t] : void 0
    }
    removeValueFromRenderState(e, {vars: t, style: n}) {
        delete t[e],
        delete n[e]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        let {children: e} = this.props;
        Nt(e) && (this.childSubscription = e.on(`change`, e => {
            this.current && (this.current.textContent = `${e}`)
        }
        ))
    }
}
;
function Yl(e) {
    return window.getComputedStyle(e)
}
var Xl = class extends Jl {
    constructor() {
        super(...arguments),
        this.type = `html`,
        this.renderInstance = yn
    }
    readValueFromInstance(e, t) {
        if (zt.has(t)) {
            let e = Mi(t);
            return e && e.default || 0
        } else {
            let n = Yl(e)
              , r = (Vt(t) ? n.getPropertyValue(t) : n[t]) || 0;
            return typeof r == `string` ? r.trim() : r
        }
    }
    measureInstanceViewportBox(e, {transformPagePoint: t}) {
        return Ks(e, t)
    }
    build(e, t, n) {
        ln(e, t, n.transformTemplate)
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return Tn(e, t, n)
    }
}
  , Zl = class extends Jl {
    constructor() {
        super(...arguments),
        this.type = `svg`,
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Es
    }
    getBaseTargetFromProps(e, t) {
        return e[t]
    }
    readValueFromInstance(e, t) {
        if (zt.has(t)) {
            let e = Mi(t);
            return e && e.default || 0
        }
        return t = bn.has(t) ? t : mt(t),
        e.getAttribute(t)
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return En(e, t, n)
    }
    build(e, t, n) {
        hn(e, t, this.isSVGTag, n.transformTemplate)
    }
    renderInstance(e, t, n, r) {
        xn(e, t, n, r)
    }
    mount(e) {
        this.isSVGTag = vn(e.tagName),
        super.mount(e)
    }
}
  , Ql = (e, t) => Dt(e) ? new Zl(t) : new Xl(t,{
    allowProjection: e !== S.Fragment
})
  , J = et(Ln({
    ...Bo,
    ...Ll,
    ...Sl,
    ...Rl
}, Ql));
function $l(e) {
    let t = me( () => Mr(e))
      , {isStatic: n} = (0,
    S.useContext)(ge);
    if (n) {
        let[,n] = (0,
        S.useState)(e);
        (0,
        S.useEffect)( () => t.on(`change`, n), [])
    }
    return t
}
function eu(e, t) {
    let n = $l(t())
      , r = () => n.set(t());
    return r(),
    Te( () => {
        let t = () => I.preRender(r, !1, !0)
          , n = e.map(e => e.on(`change`, t));
        return () => {
            n.forEach(e => e()),
            ze(r)
        }
    }
    ),
    n
}
function tu(e) {
    return typeof e == `number` ? e : parseFloat(e)
}
function nu(e, t={}) {
    let {isStatic: n} = (0,
    S.useContext)(ge)
      , r = (0,
    S.useRef)(null)
      , i = $l(Nt(e) ? tu(e.get()) : e)
      , a = (0,
    S.useRef)(i.get())
      , o = (0,
    S.useRef)( () => {}
    )
      , s = () => {
        let e = r.current;
        e && e.time === 0 && e.sample(Be.delta),
        c(),
        r.current = io({
            keyframes: [i.get(), a.current],
            velocity: i.getVelocity(),
            type: `spring`,
            restDelta: .001,
            restSpeed: .01,
            ...t,
            onUpdate: o.current
        })
    }
      , c = () => {
        r.current && r.current.stop()
    }
    ;
    return (0,
    S.useInsertionEffect)( () => i.attach( (e, t) => n ? t(e) : (a.current = e,
    o.current = t,
    I.update(s),
    i.get()), c), [JSON.stringify(t)]),
    Te( () => {
        if (Nt(e))
            return e.on(`change`, e => i.set(tu(e)))
    }
    , [i]),
    i
}
var ru = e => e && typeof e == `object` && e.mix
  , iu = e => ru(e) ? e.mix : void 0;
function au(...e) {
    let t = !Array.isArray(e[0])
      , n = t ? 0 : -1
      , r = e[0 + n]
      , i = e[1 + n]
      , a = e[2 + n]
      , o = e[3 + n]
      , s = Ja(i, a, {
        mixer: iu(a[0]),
        ...o
    });
    return t ? s(r) : s
}
function ou(e) {
    Ar.current = [],
    e();
    let t = eu(Ar.current, e);
    return Ar.current = void 0,
    t
}
function su(e, t, n, r) {
    if (typeof e == `function`)
        return ou(e);
    let i = typeof t == `function` ? t : au(t, n, r);
    return Array.isArray(e) ? cu(e, i) : cu([e], ([e]) => i(e))
}
function cu(e, t) {
    let n = me( () => []);
    return eu(e, () => {
        n.length = 0;
        let r = e.length;
        for (let t = 0; t < r; t++)
            n[t] = e[t].get();
        return t(n)
    }
    )
}
var lu = ({className: e}) => {
    let t = (0,
    S.useRef)(null)
      , [n,r] = (0,
    S.useState)(!1)
      , [i,a] = (0,
    S.useState)(!1)
      , o = (0,
    S.useRef)(null)
      , s = (0,
    S.useRef)({
        x: 0,
        y: 0
    })
      , c = (0,
    S.useRef)(0)
      , l = {
        damping: 20,
        stiffness: 150,
        mass: .6
    }
      , u = nu(0, l)
      , d = nu(0, l)
      , [f,p] = (0,
    S.useState)(!1)
      , [m,h] = (0,
    S.useState)(!1);
    (0,
    S.useEffect)( () => {
        let e = () => p(window.innerWidth < 1024);
        return e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
    }
    , []),
    (0,
    S.useEffect)( () => {
        if (!f)
            return;
        let e = setInterval( () => {
            if (m) {
                u.set(0),
                d.set(0);
                return
            }
            Math.random() < .3 ? (h(!0),
            u.set(0),
            d.set(0),
            setTimeout( () => h(!1), 3e3)) : (u.set((Math.random() - .5) * 80),
            d.set((Math.random() - .5) * 60))
        }
        , 3e3);
        return () => clearInterval(e)
    }
    , [f, u, d, m]);
    let g = su(u, [-40, 40], [-15, 15])
      , _ = su(d, [-40, 40], [-12, 12])
      , v = su(u, [-40, 40], [-5, 5])
      , y = su(u, [-40, 40], [-5, 5]);
    return (0,
    S.useEffect)( () => {
        let e = e => {
            if (!t.current)
                return;
            let i = t.current.getBoundingClientRect()
              , a = i.left + i.width / 2
              , o = i.top + i.height / 2
              , l = (e.clientX - a) / (window.innerWidth / 2)
              , f = (e.clientY - o) / (window.innerHeight / 2);
            u.set(l * 40),
            d.set(f * 30);
            let p = Math.sqrt((e.clientX - s.current.x) ** 2 + (e.clientY - s.current.y) ** 2);
            c.current = p,
            s.current = {
                x: e.clientX,
                y: e.clientY
            },
            p > 150 && !n && (r(!0),
            setTimeout( () => r(!1), 200))
        }
        ;
        return window.addEventListener(`mousemove`, e),
        () => window.removeEventListener(`mousemove`, e)
    }
    , [n]),
    (0,
    F.jsxs)(`div`, {
        ref: t,
        className: `relative flex items-center justify-center transition-all duration-700 ${e}`,
        onMouseEnter: () => {
            o.current = setTimeout( () => {
                a(!0)
            }
            , 2e3)
        }
        ,
        onMouseLeave: () => {
            o.current && clearTimeout(o.current),
            a(!1)
        }
        ,
        children: [(0,
        F.jsx)(J.div, {
            animate: {
                rotate: 360
            },
            transition: {
                duration: 30,
                repeat: 1 / 0,
                ease: `linear`
            },
            className: `absolute w-[500px] h-[500px] border border-[var(--theme-accent)]/5 rounded-full`
        }), (0,
        F.jsxs)(J.svg, {
            viewBox: `0 0 240 280`,
            className: `w-full h-full max-w-xl transition-all duration-1000 ease-in-out cursor-pointer`,
            style: {
                scale: i ? .75 : 1,
                y: i ? -20 : 0
            },
            animate: n ? {
                x: [-2, 2, -1, 3, 0],
                filter: [`hue-rotate(0deg)`, `hue-rotate(90deg)`, `hue-rotate(0deg)`]
            } : {},
            children: [(0,
            F.jsxs)(J.g, {
                style: {
                    x: v
                },
                animate: m ? {
                    x: [0, -3, 3, -3, 0]
                } : {},
                transition: {
                    duration: 1.5,
                    repeat: m ? 1 / 0 : 0,
                    ease: `easeInOut`
                },
                children: [(0,
                F.jsx)(`path`, {
                    d: `M70,200 L170,200 L190,280 L50,280 Z`,
                    fill: `rgba(var(--bg-black-rgb), 0.4)`,
                    stroke: `var(--tier-2)`,
                    strokeWidth: `1`
                }), (0,
                F.jsx)(`rect`, {
                    x: `118`,
                    y: `200`,
                    width: `4`,
                    height: `80`,
                    fill: `var(--theme-accent)`,
                    opacity: `0.2`
                }), (0,
                F.jsxs)(`g`, {
                    children: [(0,
                    F.jsx)(`circle`, {
                        cx: `70`,
                        cy: `205`,
                        r: `4`,
                        fill: `var(--bg-black)`,
                        stroke: `var(--tier-3)`,
                        strokeWidth: `1`
                    }), (0,
                    F.jsx)(`path`, {
                        d: `M70,205 L40,240 L55,265`,
                        fill: `none`,
                        stroke: `var(--tier-1)`,
                        strokeWidth: `2`,
                        strokeLinecap: `round`
                    }), (0,
                    F.jsx)(J.circle, {
                        cx: `55`,
                        cy: `265`,
                        r: `2.5`,
                        fill: `var(--theme-accent)`,
                        animate: {
                            opacity: [.5, 1, .5]
                        },
                        transition: {
                            duration: .15,
                            repeat: 1 / 0
                        }
                    }), (0,
                    F.jsx)(`circle`, {
                        cx: `170`,
                        cy: `205`,
                        r: `4`,
                        fill: `var(--bg-black)`,
                        stroke: `var(--tier-3)`,
                        strokeWidth: `1`
                    }), (0,
                    F.jsx)(J.path, {
                        d: i || m ? `M170,205 L210,180 L230,150` : `M170,205 L200,240 L185,265`,
                        fill: `none`,
                        stroke: `var(--tier-1)`,
                        strokeWidth: `2.5`,
                        strokeLinecap: `round`,
                        animate: i || m ? {
                            rotate: [0, -15, 15, -15, 0]
                        } : {
                            rotate: 0
                        },
                        transition: {
                            duration: 1.5,
                            repeat: i || m ? 1 / 0 : 0,
                            ease: `easeInOut`
                        },
                        style: {
                            originX: `170px`,
                            originY: `205px`
                        }
                    }), (0,
                    F.jsx)(J.circle, {
                        animate: i || m ? {
                            cx: 230,
                            cy: 150,
                            x: [0, -2, 2, -2, 0]
                        } : {
                            cx: 185,
                            cy: 265
                        },
                        r: `3`,
                        fill: `var(--theme-accent)`,
                        transition: {
                            duration: .5
                        }
                    })]
                })]
            }), (0,
            F.jsx)(J.g, {
                style: {
                    rotate: y,
                    x: v
                },
                children: (0,
                F.jsx)(`rect`, {
                    x: `115`,
                    y: `160`,
                    width: `10`,
                    height: `40`,
                    fill: `var(--tier-3)`,
                    opacity: `0.3`
                })
            }), (0,
            F.jsxs)(J.g, {
                style: {
                    x: u,
                    y: d,
                    rotate: y
                },
                "transform-origin": `120 120`,
                animate: m ? {
                    rotate: [0, -5, 5, -5, 0]
                } : {},
                transition: {
                    duration: 1.5,
                    repeat: m ? 1 / 0 : 0,
                    ease: `easeInOut`
                },
                children: [(0,
                F.jsx)(`circle`, {
                    cx: `120`,
                    cy: `120`,
                    r: `70`,
                    fill: `var(--bg-black)`,
                    stroke: `var(--tier-1)`,
                    strokeWidth: `2`
                }), (0,
                F.jsx)(J.circle, {
                    cx: `120`,
                    cy: `120`,
                    r: `62`,
                    fill: `none`,
                    stroke: `var(--tier-3)`,
                    strokeWidth: `0.5`,
                    strokeDasharray: `10 20`,
                    animate: {
                        rotate: 360
                    },
                    transition: {
                        duration: 10,
                        repeat: 1 / 0,
                        ease: `linear`
                    }
                }), (0,
                F.jsxs)(J.g, {
                    style: {
                        x: g,
                        y: _
                    },
                    children: [(0,
                    F.jsx)(`rect`, {
                        x: `80`,
                        y: `105`,
                        width: `80`,
                        height: `30`,
                        rx: `15`,
                        fill: `rgba(255,255,255,0.03)`,
                        stroke: `var(--tier-3)`,
                        strokeWidth: `1`
                    }), (0,
                    F.jsx)(J.g, {
                        children: i ? (0,
                        F.jsxs)(F.Fragment, {
                            children: [(0,
                            F.jsx)(`path`, {
                                d: `M92,115 Q100,108 108,115`,
                                fill: `none`,
                                stroke: `var(--theme-accent)`,
                                strokeWidth: `3`,
                                strokeLinecap: `round`
                            }), (0,
                            F.jsx)(`path`, {
                                d: `M132,115 Q140,108 148,115`,
                                fill: `none`,
                                stroke: `var(--theme-accent)`,
                                strokeWidth: `3`,
                                strokeLinecap: `round`
                            })]
                        }) : (0,
                        F.jsxs)(F.Fragment, {
                            children: [(0,
                            F.jsx)(`circle`, {
                                cx: `100`,
                                cy: `120`,
                                r: `4`,
                                fill: `var(--theme-accent)`
                            }), (0,
                            F.jsx)(`circle`, {
                                cx: `140`,
                                cy: `120`,
                                r: `4`,
                                fill: `var(--theme-accent)`
                            })]
                        })
                    })]
                }), (0,
                F.jsx)(`path`, {
                    d: `M120,50 L120,30 L135,15`,
                    fill: `none`,
                    stroke: `var(--tier-1)`,
                    strokeWidth: `2`,
                    strokeLinecap: `round`
                }), (0,
                F.jsx)(J.circle, {
                    cx: `135`,
                    cy: `15`,
                    r: `3`,
                    fill: `var(--theme-accent)`,
                    animate: {
                        opacity: [.3, 1, .3]
                    },
                    transition: {
                        duration: 1,
                        repeat: 1 / 0
                    }
                })]
            }), !i && (0,
            F.jsxs)(J.g, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                transform: `translate(45, 245)`,
                children: [(0,
                F.jsx)(`path`, {
                    d: `M0,0 L150,0 M10,10 L140,10 M20,20 L130,20`,
                    stroke: `var(--theme-accent)`,
                    strokeWidth: `0.5`,
                    opacity: `0.3`
                }), [...[, , , , , ]].map( (e, t) => (0,
                F.jsx)(J.circle, {
                    cx: 30 + t * 25,
                    r: `1`,
                    fill: `var(--theme-accent)`,
                    animate: {
                        y: [0, -40],
                        opacity: [0, .8, 0]
                    },
                    transition: {
                        duration: 1.5,
                        repeat: 1 / 0,
                        delay: t * .3
                    }
                }, t))]
            })]
        }), i && (0,
        F.jsx)(J.div, {
            initial: {
                opacity: 0,
                y: 10
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: `absolute bottom-1/4 bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 px-3 py-1 rounded text-[0.6rem] font-mono text-[var(--theme-accent)] uppercase tracking-widest`,
            children: `GREETING_PROTOCOL_ALPHA`
        })]
    })
}
  , uu = ({onExploreProjects: e, isDockVisible: t=!1}) => {
    let[n,r] = S.useState(`VINEET SAHOO`)
      , [i,a] = S.useState(!1);
    return S.useEffect( () => {
        let e = () => a(window.innerWidth < 1024);
        return e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
    }
    , []),
    S.useEffect( () => {
        let e = 0
          , t = i ? `VINEET SAHOO` : `VINEET SAHOO`
          , n = setInterval( () => {
            r(n => t.split(``).map( (n, r) => r < e ? t[r] : n === ` ` ? ` ` : `ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%#!@$*`[Math.floor(Math.random() * 42)]).join(``)),
            e >= t.length && clearInterval(n),
            e += 1 / 3
        }
        , 40);
        return () => clearInterval(n)
    }
    , [i]),
    (0,
    F.jsx)(`div`, {
        className: `flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter`,
        children: (0,
        F.jsxs)(`div`, {
            className: `relative min-h-[calc(100dvh-180px)] lg:min-h-[calc(100vh-180px)] border-none bg-transparent overflow-hidden flex flex-col justify-between p-0`,
            children: [(0,
            F.jsx)(`div`, {
                className: `absolute inset-0 flex justify-center items-center z-0`,
                children: (0,
                F.jsxs)(`div`, {
                    className: `relative w-full h-full max-w-xl pointer-events-none flex items-center justify-center z-10`,
                    children: [(0,
                    F.jsx)(J.div, {
                        animate: i ? {
                            y: [0, -10, 0]
                        } : {},
                        transition: i ? {
                            duration: 3,
                            repeat: 1 / 0,
                            ease: `easeInOut`
                        } : {},
                        className: `w-full h-full flex items-center justify-center`,
                        children: (0,
                        F.jsx)(lu, {
                            className: `w-[110%] h-[110%] lg:w-full lg:h-full opacity-80 lg:opacity-100 scale-95 lg:scale-100 translate-y-8 lg:translate-y-0 transition-transform`
                        })
                    }), (0,
                    F.jsx)(`div`, {
                        className: `absolute inset-0 bg-gradient-to-t from-[var(--bg-black)] via-transparent to-[var(--bg-black)]/40 pointer-events-none`
                    })]
                })
            }), (0,
            F.jsxs)(`div`, {
                className: `relative z-10 flex flex-col min-h-[inherit] justify-between p-0`,
                children: [(0,
                F.jsxs)(`div`, {
                    className: `flex flex-col lg:flex-row justify-between gap-6 lg:gap-8 items-start w-full px-0`,
                    children: [(0,
                    F.jsx)(`div`, {
                        className: `flex flex-col gap-3 lg:gap-4 max-w-lg text-left`,
                        children: (0,
                        F.jsxs)(`h2`, {
                            className: `text-5xl lg:text-5xl font-bold font-satoshi text-white leading-tight tracking-tight`,
                            children: [`CS Student & `, (0,
                            F.jsx)(`br`, {
                                className: `sm:hidden`
                            }), ` Systems Builder `, (0,
                            F.jsx)(`br`, {}), ` Based in `, (0,
                            F.jsx)(`span`, {
                                className: `text-red-500`,
                                children: `India.`
                            })]
                        })
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col gap-6 lg:gap-8 lg:text-right lg:items-end`,
                        children: [(0,
                        F.jsx)(`p`, {
                            className: `text-sm lg:text-base text-white/60 font-medium leading-relaxed max-w-[280px] lg:max-w-sm font-inter`,
                            children: `Exploring real-time systems, backend architectures, and unconventional ideas.`
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col gap-3 lg:self-end`,
                            children: [(0,
                            F.jsxs)(`button`, {
                                onClick: e,
                                className: `group relative px-4 py-2.5 sm:px-6 sm:py-3 bg-red-500 text-white font-bold font-satoshi text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all overflow-hidden flex items-center justify-between gap-4 w-56 sm:w-auto shadow-[0_0_20px_rgba(239,68,68,0.2)] rounded-lg cursor-target`,
                                children: [(0,
                                F.jsx)(`span`, {
                                    children: `Explore Projects`
                                }), (0,
                                F.jsx)(se, {
                                    size: 14,
                                    fill: `currentColor`
                                })]
                            }), (0,
                            F.jsxs)(`a`, {
                                href: `/cv.pdf`,
                                download: `Rohit_Kumar_Sahoo_CV.pdf`,
                                className: `group relative px-4 py-2.5 sm:px-6 sm:py-3 bg-[#0d0d0d] border border-white/10 text-white/80 font-bold font-satoshi text-xs uppercase tracking-wider hover:bg-white/10 hover:text-white transition-all flex items-center justify-between gap-4 w-56 sm:w-auto rounded-lg cursor-target`,
                                children: [(0,
                                F.jsx)(`span`, {
                                    children: `Download CV`
                                }), (0,
                                F.jsx)(j, {
                                    size: 14
                                })]
                            })]
                        })]
                    })]
                }), (0,
                F.jsx)(J.div, {
                    animate: {
                        y: i ? -30 : t ? -95 : 12,
                        opacity: 1
                    },
                    transition: {
                        type: `spring`,
                        stiffness: 200,
                        damping: 30
                    },
                    className: `mt-auto w-full pt-10 pb-0 pointer-events-none`,
                    children: (0,
                    F.jsxs)(`h1`, {
                        className: `text-[10vw] lg:text-[6vw] font-bold font-satoshi tracking-tight leading-none text-white drop-shadow-[0_0_50px_rgba(239,68,68,0.1)] uppercase text-center break-words pb-2`,
                        children: [n, (0,
                        F.jsx)(`span`, {
                            className: `inline-block w-[1.5vw] h-[1.5vw] bg-red-500 ml-1 align-baseline translate-y-[-0.2vw]`
                        })]
                    })
                })]
            })]
        })
    })
}
  , du = (e, t) => {
    let n = e.startsWith(`#`) ? e.slice(1) : e;
    n.length === 3 && (n = n.split(``).map(e => e + e).join(``));
    let r = parseInt(n, 16)
      , i = r >> 16 & 255
      , a = r >> 8 & 255
      , o = r & 255;
    return i = Math.max(0, Math.min(255, Math.floor(i * (1 - t)))),
    a = Math.max(0, Math.min(255, Math.floor(a * (1 - t)))),
    o = Math.max(0, Math.min(255, Math.floor(o * (1 - t)))),
    `#` + ((1 << 24) + (i << 16) + (a << 8) + o).toString(16).slice(1).toUpperCase()
}
  , fu = ({color: e=`#5227FF`, size: t=1, items: n=[], className: r=``}) => {
    let i = n.slice(0, 3);
    for (; i.length < 3; )
        i.push(null);
    let[a,o] = (0,
    S.useState)(!1)
      , [s,c] = (0,
    S.useState)(Array.from({
        length: 3
    }, () => ({
        x: 0,
        y: 0
    })))
      , l = du(e, .15)
      , u = () => o(!0)
      , d = () => {
        o(!1),
        c(Array.from({
            length: 3
        }, () => ({
            x: 0,
            y: 0
        })))
    }
      , f = (e, t) => {
        if (!a)
            return;
        let n = e.currentTarget.getBoundingClientRect()
          , r = n.left + n.width / 2
          , i = n.top + n.height / 2
          , o = (e.clientX - r) * .12
          , s = (e.clientY - i) * .12;
        c(e => {
            let n = [...e];
            return n[t] = {
                x: o,
                y: s
            },
            n
        }
        )
    }
      , p = (e, t) => {
        c(e => {
            let n = [...e];
            return n[t] = {
                x: 0,
                y: 0
            },
            n
        }
        )
    }
      , m = {
        "--folder-color": e,
        "--folder-back-color": l,
        "--paper-1": `#0f0f0f`,
        "--paper-2": `#0a0a0a`,
        "--paper-3": `#121212`,
        "--paper-border": `rgba(255,255,255,0.08)`
    }
      , h = `folder ${a ? `open` : ``}`.trim();
    return (0,
    F.jsx)(`div`, {
        style: {
            transform: `scale(${t})`
        },
        className: r,
        onMouseEnter: u,
        onMouseLeave: d,
        children: (0,
        F.jsx)(`div`, {
            className: h,
            style: m,
            children: (0,
            F.jsxs)(`div`, {
                className: `folder__back`,
                children: [i.map( (e, t) => (0,
                F.jsx)(`div`, {
                    className: `paper paper-${t + 1}`,
                    onMouseMove: e => f(e, t),
                    onMouseLeave: e => p(e, t),
                    style: a ? {
                        "--magnet-x": `${s[t]?.x || 0}px`,
                        "--magnet-y": `${s[t]?.y || 0}px`
                    } : {},
                    children: e
                }, t)), (0,
                F.jsx)(`div`, {
                    className: `folder__front`
                }), (0,
                F.jsx)(`div`, {
                    className: `folder__front right`
                })]
            })
        })
    })
}
;
function pu(e) {
    if (e === void 0)
        throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
    return e
}
function mu(e, t) {
    e.prototype = Object.create(t.prototype),
    e.prototype.constructor = e,
    e.__proto__ = t
}
var hu = {
    autoSleep: 120,
    force3D: `auto`,
    nullTargetWarn: 1,
    units: {
        lineHeight: ``
    }
}, gu = {
    duration: .5,
    overwrite: !1,
    delay: 0
}, _u, vu, Y, yu = 1e8, X = 1 / yu, bu = Math.PI * 2, xu = bu / 4, Su = 0, Cu = Math.sqrt, wu = Math.cos, Tu = Math.sin, Eu = function(e) {
    return typeof e == `string`
}, Du = function(e) {
    return typeof e == `function`
}, Ou = function(e) {
    return typeof e == `number`
}, ku = function(e) {
    return e === void 0
}, Au = function(e) {
    return typeof e == `object`
}, ju = function(e) {
    return e !== !1
}, Mu = function() {
    return typeof window < `u`
}, Nu = function(e) {
    return Du(e) || Eu(e)
}, Pu = typeof ArrayBuffer == `function` && ArrayBuffer.isView || function() {}
, Fu = Array.isArray, Iu = /random\([^)]+\)/g, Lu = /,\s*/g, Ru = /(?:-?\.?\d|\.)+/gi, zu = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, Bu = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Vu = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, Hu = /[+-]=-?[.\d]+/, Uu = /[^,'"\[\]\s]+/gi, Wu = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Gu, Ku, qu, Ju, Yu = {}, Xu = {}, Zu, Qu = function(e) {
    return (Xu = Ad(e, Yu)) && Jp
}, $u = function(e, t) {
    return console.warn(`Invalid property`, e, `set to`, t, `Missing plugin? gsap.registerPlugin()`)
}, ed = function(e, t) {
    return !t && console.warn(e)
}, td = function(e, t) {
    return e && (Yu[e] = t) && Xu && (Xu[e] = t) || Yu
}, nd = function() {
    return 0
}, rd = {
    suppressEvents: !0,
    isStart: !0,
    kill: !1
}, id = {
    suppressEvents: !0,
    kill: !1
}, ad = {
    suppressEvents: !0
}, od = {}, sd = [], cd = {}, ld, ud = {}, dd = {}, fd = 30, pd = [], md = ``, hd = function(e) {
    var t = e[0], n, r;
    if (Au(t) || Du(t) || (e = [e]),
    !(n = (t._gsap || {}).harness)) {
        for (r = pd.length; r-- && !pd[r].targetTest(t); )
            ;
        n = pd[r]
    }
    for (r = e.length; r--; )
        e[r] && (e[r]._gsap || (e[r]._gsap = new ip(e[r],n))) || e.splice(r, 1);
    return e
}, gd = function(e) {
    return e._gsap || hd(mf(e))[0]._gsap
}, _d = function(e, t, n) {
    return (n = e[t]) && Du(n) ? e[t]() : ku(n) && e.getAttribute && e.getAttribute(t) || n
}, vd = function(e, t) {
    return (e = e.split(`,`)).forEach(t) || e
}, yd = function(e) {
    return Math.round(e * 1e5) / 1e5 || 0
}, bd = function(e) {
    return Math.round(e * 1e7) / 1e7 || 0
}, xd = function(e, t) {
    var n = t.charAt(0)
      , r = parseFloat(t.substr(2));
    return e = parseFloat(e),
    n === `+` ? e + r : n === `-` ? e - r : n === `*` ? e * r : e / r
}, Sd = function(e, t) {
    for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n; )
        ;
    return r < n
}, Cd = function() {
    var e = sd.length, t = sd.slice(0), n, r;
    for (cd = {},
    sd.length = 0,
    n = 0; n < e; n++)
        r = t[n],
        r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0)
}, wd = function(e) {
    return !!(e._initted || e._startAt || e.add)
}, Td = function(e, t, n, r) {
    sd.length && !vu && Cd(),
    e.render(t, n, r || !!(vu && t < 0 && wd(e))),
    sd.length && !vu && Cd()
}, Ed = function(e) {
    var t = parseFloat(e);
    return (t || t === 0) && (e + ``).match(Uu).length < 2 ? t : Eu(e) ? e.trim() : e
}, Dd = function(e) {
    return e
}, Od = function(e, t) {
    for (var n in t)
        n in e || (e[n] = t[n]);
    return e
}, kd = function(e) {
    return function(t, n) {
        for (var r in n)
            r in t || r === `duration` && e || r === `ease` || (t[r] = n[r])
    }
}, Ad = function(e, t) {
    for (var n in t)
        e[n] = t[n];
    return e
}, jd = function e(t, n) {
    for (var r in n)
        r !== `__proto__` && r !== `constructor` && r !== `prototype` && (t[r] = Au(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
    return t
}, Md = function(e, t) {
    var n = {}, r;
    for (r in e)
        r in t || (n[r] = e[r]);
    return n
}, Nd = function(e) {
    var t = e.parent || Gu
      , n = e.keyframes ? kd(Fu(e.keyframes)) : Od;
    if (ju(e.inherit))
        for (; t; )
            n(e, t.vars.defaults),
            t = t.parent || t._dp;
    return e
}, Pd = function(e, t) {
    for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n]; )
        ;
    return n < 0
}, Fd = function(e, t, n, r, i) {
    n === void 0 && (n = `_first`),
    r === void 0 && (r = `_last`);
    var a = e[r], o;
    if (i)
        for (o = t[i]; a && a[i] > o; )
            a = a._prev;
    return a ? (t._next = a._next,
    a._next = t) : (t._next = e[n],
    e[n] = t),
    t._next ? t._next._prev = t : e[r] = t,
    t._prev = a,
    t.parent = t._dp = e,
    t
}, Id = function(e, t, n, r) {
    n === void 0 && (n = `_first`),
    r === void 0 && (r = `_last`);
    var i = t._prev
      , a = t._next;
    i ? i._next = a : e[n] === t && (e[n] = a),
    a ? a._prev = i : e[r] === t && (e[r] = i),
    t._next = t._prev = t.parent = null
}, Ld = function(e, t) {
    e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e),
    e._act = 0
}, Rd = function(e, t) {
    if (e && (!t || t._end > e._dur || t._start < 0))
        for (var n = e; n; )
            n._dirty = 1,
            n = n.parent;
    return e
}, zd = function(e) {
    for (var t = e.parent; t && t.parent; )
        t._dirty = 1,
        t.totalDuration(),
        t = t.parent;
    return e
}, Bd = function(e, t, n, r) {
    return e._startAt && (vu ? e._startAt.revert(id) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r))
}, Vd = function e(t) {
    return !t || t._ts && e(t.parent)
}, Hd = function(e) {
    return e._repeat ? Ud(e._tTime, e = e.duration() + e._rDelay) * e : 0
}, Ud = function(e, t) {
    var n = Math.floor(e = bd(e / t));
    return e && n === e ? n - 1 : n
}, Wd = function(e, t) {
    return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
}, Gd = function(e) {
    return e._end = bd(e._start + (e._tDur / Math.abs(e._ts || e._rts || X) || 0))
}, Kd = function(e, t) {
    var n = e._dp;
    return n && n.smoothChildTiming && e._ts && (e._start = bd(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)),
    Gd(e),
    n._dirty || Rd(n, e)),
    e
}, qd = function(e, t) {
    var n;
    if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = Wd(e.rawTime(), t),
    (!t._dur || cf(0, t.totalDuration(), n) - t._tTime > X) && t.render(n, !0)),
    Rd(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
        if (e._dur < e.duration())
            for (n = e; n._dp; )
                n.rawTime() >= 0 && n.totalTime(n._tTime),
                n = n._dp;
        e._zTime = -X
    }
}, Jd = function(e, t, n, r) {
    return t.parent && Ld(t),
    t._start = bd((Ou(n) ? n : n || e !== Gu ? af(e, n, t) : e._time) + t._delay),
    t._end = bd(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)),
    Fd(e, t, `_first`, `_last`, e._sort ? `_start` : 0),
    Qd(t) || (e._recent = t),
    r || qd(e, t),
    e._ts < 0 && Kd(e, e._tTime),
    e
}, Yd = function(e, t) {
    return (Yu.ScrollTrigger || $u(`scrollTrigger`, t)) && Yu.ScrollTrigger.create(t, e)
}, Xd = function(e, t, n, r, i) {
    if (pp(e, t, i),
    !e._initted)
        return 1;
    if (!n && e._pt && !vu && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && ld !== Gf.frame)
        return sd.push(e),
        e._lazy = [i, r],
        1
}, Zd = function e(t) {
    var n = t.parent;
    return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n))
}, Qd = function(e) {
    var t = e.data;
    return t === `isFromStart` || t === `isStart`
}, $d = function(e, t, n, r) {
    var i = e.ratio, a = t < 0 || !t && (!e._start && Zd(e) && !(!e._initted && Qd(e)) || (e._ts < 0 || e._dp._ts < 0) && !Qd(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
    if (o && e._repeat && (s = cf(0, e._tDur, t),
    l = Ud(s, o),
    e._yoyo && l & 1 && (a = 1 - a),
    l !== Ud(e._tTime, o) && (i = 1 - a,
    e.vars.repeatRefresh && e._initted && e.invalidate())),
    a !== i || vu || r || e._zTime === X || !t && e._zTime) {
        if (!e._initted && Xd(e, t, r, n, s))
            return;
        for (u = e._zTime,
        e._zTime = t || (n ? X : 0),
        n ||= t && !u,
        e.ratio = a,
        e._from && (a = 1 - a),
        e._time = 0,
        e._tTime = s,
        c = e._pt; c; )
            c.r(a, c.d),
            c = c._next;
        t < 0 && Bd(e, t, n, !0),
        e._onUpdate && !n && jf(e, `onUpdate`),
        s && e._repeat && !n && e.parent && jf(e, `onRepeat`),
        (t >= e._tDur || t < 0) && e.ratio === a && (a && Ld(e, 1),
        !n && !vu && (jf(e, a ? `onComplete` : `onReverseComplete`, !0),
        e._prom && e._prom()))
    } else
        e._zTime ||= t
}, ef = function(e, t, n) {
    var r;
    if (n > t)
        for (r = e._first; r && r._start <= n; ) {
            if (r.data === `isPause` && r._start > t)
                return r;
            r = r._next
        }
    else
        for (r = e._last; r && r._start >= n; ) {
            if (r.data === `isPause` && r._start < t)
                return r;
            r = r._prev
        }
}, tf = function(e, t, n, r) {
    var i = e._repeat
      , a = bd(t) || 0
      , o = e._tTime / e._tDur;
    return o && !r && (e._time *= a / e._dur),
    e._dur = a,
    e._tDur = i ? i < 0 ? 1e10 : bd(a * (i + 1) + e._rDelay * i) : a,
    o > 0 && !r && Kd(e, e._tTime = e._tDur * o),
    e.parent && Gd(e),
    n || Rd(e.parent, e),
    e
}, nf = function(e) {
    return e instanceof op ? Rd(e) : tf(e, e._dur)
}, rf = {
    _start: 0,
    endTime: nd,
    totalDuration: nd
}, af = function e(t, n, r) {
    var i = t.labels, a = t._recent || rf, o = t.duration() >= yu ? a.endTime(!1) : t._dur, s, c, l;
    return Eu(n) && (isNaN(n) || n in i) ? (c = n.charAt(0),
    l = n.substr(-1) === `%`,
    s = n.indexOf(`=`),
    c === `<` || c === `>` ? (s >= 0 && (n = n.replace(/=/, ``)),
    (c === `<` ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o),
    i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)),
    l && r && (c = c / 100 * (Fu(r) ? r[0] : r).totalDuration()),
    s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n
}, of = function(e, t, n) {
    var r = Ou(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
    if (r && (a.duration = t[1]),
    a.parent = n,
    e) {
        for (o = a,
        s = n; s && !(`immediateRender`in o); )
            o = s.vars.defaults || {},
            s = ju(s.vars.inherit) && s.parent;
        a.immediateRender = ju(o.immediateRender),
        e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1]
    }
    return new bp(t[0],a,t[i + 1])
}, sf = function(e, t) {
    return e || e === 0 ? t(e) : t
}, cf = function(e, t, n) {
    return n < e ? e : n > t ? t : n
}, lf = function(e, t) {
    return !Eu(e) || !(t = Wu.exec(e)) ? `` : t[1]
}, uf = function(e, t, n) {
    return sf(n, function(n) {
        return cf(e, t, n)
    })
}, df = [].slice, ff = function(e, t) {
    return e && Au(e) && `length`in e && (!t && !e.length || e.length - 1 in e && Au(e[0])) && !e.nodeType && e !== Ku
}, pf = function(e, t, n) {
    return n === void 0 && (n = []),
    e.forEach(function(e) {
        var r;
        return Eu(e) && !t || ff(e, 1) ? (r = n).push.apply(r, mf(e)) : n.push(e)
    }) || n
}, mf = function(e, t, n) {
    return Y && !t && Y.selector ? Y.selector(e) : Eu(e) && !n && (qu || !Kf()) ? df.call((t || Ju).querySelectorAll(e), 0) : Fu(e) ? pf(e, n) : ff(e) ? df.call(e, 0) : e ? [e] : []
}, hf = function(e) {
    return e = mf(e)[0] || ed(`Invalid scope`) || {},
    function(t) {
        var n = e.current || e.nativeElement || e;
        return mf(t, n.querySelectorAll ? n : n === e ? ed(`Invalid scope`) || Ju.createElement(`div`) : e)
    }
}, gf = function(e) {
    return e.sort(function() {
        return .5 - Math.random()
    })
}, _f = function(e) {
    if (Du(e))
        return e;
    var t = Au(e) ? e : {
        each: e
    }
      , n = $f(t.ease)
      , r = t.from || 0
      , i = parseFloat(t.base) || 0
      , a = {}
      , o = r > 0 && r < 1
      , s = isNaN(r) || o
      , c = t.axis
      , l = r
      , u = r;
    return Eu(r) ? l = u = {
        center: .5,
        edges: .5,
        end: 1
    }[r] || 0 : !o && s && (l = r[0],
    u = r[1]),
    function(e, o, d) {
        var f = (d || t).length, p = a[f], m, h, g, _, v, y, b, x, S;
        if (!p) {
            if (S = t.grid === `auto` ? 0 : (t.grid || [1, yu])[1],
            !S) {
                for (b = -yu; b < (b = d[S++].getBoundingClientRect().left) && S < f; )
                    ;
                S < f && S--
            }
            for (p = a[f] = [],
            m = s ? Math.min(S, f) * l - .5 : r % S,
            h = S === yu ? 0 : s ? f * u / S - .5 : r / S | 0,
            b = 0,
            x = yu,
            y = 0; y < f; y++)
                g = y % S - m,
                _ = h - (y / S | 0),
                p[y] = v = c ? Math.abs(c === `y` ? _ : g) : Cu(g * g + _ * _),
                v > b && (b = v),
                v < x && (x = v);
            r === `random` && gf(p),
            p.max = b - x,
            p.min = x,
            p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (S > f ? f - 1 : c ? c === `y` ? f / S : S : Math.max(S, f / S)) || 0) * (r === `edges` ? -1 : 1),
            p.b = f < 0 ? i - f : i,
            p.u = lf(t.amount || t.each) || 0,
            n = n && f < 0 ? Qf(n) : n
        }
        return f = (p[e] - p.min) / p.max || 0,
        bd(p.b + (n ? n(f) : f) * p.v) + p.u
    }
}, vf = function(e) {
    var t = 10 ** ((e + ``).split(`.`)[1] || ``).length;
    return function(n) {
        var r = bd(Math.round(parseFloat(n) / e) * e * t);
        return (r - r % 1) / t + (Ou(n) ? 0 : lf(n))
    }
}, yf = function(e, t) {
    var n = Fu(e), r, i;
    return !n && Au(e) && (r = n = e.radius || yu,
    e.values ? (e = mf(e.values),
    (i = !Ou(e[0])) && (r *= r)) : e = vf(e.increment)),
    sf(t, n ? Du(e) ? function(t) {
        return i = e(t),
        Math.abs(i - t) <= r ? i : t
    }
    : function(t) {
        for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = yu, s = 0, c = e.length, l, u; c--; )
            i ? (l = e[c].x - n,
            u = e[c].y - a,
            l = l * l + u * u) : l = Math.abs(e[c] - n),
            l < o && (o = l,
            s = c);
        return s = !r || o <= r ? e[s] : t,
        i || s === t || Ou(t) ? s : s + lf(t)
    }
    : vf(e))
}, bf = function(e, t, n, r) {
    return sf(Fu(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
        return Fu(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + ``).length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r
    })
}, xf = function() {
    var e = [...arguments];
    return function(t) {
        return e.reduce(function(e, t) {
            return t(e)
        }, t)
    }
}, Sf = function(e, t) {
    return function(n) {
        return e(parseFloat(n)) + (t || lf(n))
    }
}, Cf = function(e, t, n) {
    return Of(e, t, 0, 1, n)
}, wf = function(e, t, n) {
    return sf(n, function(n) {
        return e[~~t(n)]
    })
}, Tf = function e(t, n, r) {
    var i = n - t;
    return Fu(t) ? wf(t, e(0, t.length), n) : sf(r, function(e) {
        return (i + (e - t) % i) % i + t
    })
}, Ef = function e(t, n, r) {
    var i = n - t
      , a = i * 2;
    return Fu(t) ? wf(t, e(0, t.length - 1), n) : sf(r, function(e) {
        return e = (a + (e - t) % a) % a || 0,
        t + (e > i ? a - e : e)
    })
}, Df = function(e) {
    return e.replace(Iu, function(e) {
        var t = e.indexOf(`[`) + 1
          , n = e.substring(t || 7, t ? e.indexOf(`]`) : e.length - 1).split(Lu);
        return bf(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5)
    })
}, Of = function(e, t, n, r, i) {
    var a = t - e
      , o = r - n;
    return sf(i, function(t) {
        return n + ((t - e) / a * o || 0)
    })
}, kf = function e(t, n, r, i) {
    var a = isNaN(t + n) ? 0 : function(e) {
        return (1 - e) * t + e * n
    }
    ;
    if (!a) {
        var o = Eu(t), s = {}, c, l, u, d, f;
        if (r === !0 && (i = 1) && (r = null),
        o)
            t = {
                p: t
            },
            n = {
                p: n
            };
        else if (Fu(t) && !Fu(n)) {
            for (u = [],
            d = t.length,
            f = d - 2,
            l = 1; l < d; l++)
                u.push(e(t[l - 1], t[l]));
            d--,
            a = function(e) {
                e *= d;
                var t = Math.min(f, ~~e);
                return u[t](e - t)
            }
            ,
            r = n
        } else
            i || (t = Ad(Fu(t) ? [] : {}, t));
        if (!u) {
            for (c in n)
                cp.call(s, t, c, `get`, n[c]);
            a = function(e) {
                return kp(e, s) || (o ? t.p : t)
            }
        }
    }
    return sf(r, a)
}, Af = function(e, t, n) {
    var r = e.labels, i = yu, a, o, s;
    for (a in r)
        o = r[a] - t,
        o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a,
        i = o);
    return s
}, jf = function(e, t, n) {
    var r = e.vars, i = r[t], a = Y, o = e._ctx, s, c, l;
    if (i)
        return s = r[t + `Params`],
        c = r.callbackScope || e,
        n && sd.length && Cd(),
        o && (Y = o),
        l = s ? i.apply(c, s) : i.call(c),
        Y = a,
        l
}, Mf = function(e) {
    return Ld(e),
    e.scrollTrigger && e.scrollTrigger.kill(!!vu),
    e.progress() < 1 && jf(e, `onInterrupt`),
    e
}, Nf, Pf = [], Ff = function(e) {
    if (e)
        if (e = !e.name && e.default || e,
        Mu() || e.headless) {
            var t = e.name
              , n = Du(e)
              , r = t && !n && e.init ? function() {
                this._props = []
            }
            : e
              , i = {
                init: nd,
                render: kp,
                add: cp,
                kill: jp,
                modifier: Ap,
                rawVars: 0
            }
              , a = {
                targetTest: 0,
                get: 0,
                getSetter: Tp,
                aliases: {},
                register: 0
            };
            if (Kf(),
            e !== r) {
                if (ud[t])
                    return;
                Od(r, Od(Md(e, i), a)),
                Ad(r.prototype, Ad(i, Md(e, a))),
                ud[r.prop = t] = r,
                e.targetTest && (pd.push(r),
                od[t] = 1),
                t = (t === `css` ? `CSS` : t.charAt(0).toUpperCase() + t.substr(1)) + `Plugin`
            }
            td(t, r),
            e.register && e.register(Jp, r, Pp)
        } else
            Pf.push(e)
}, Z = 255, If = {
    aqua: [0, Z, Z],
    lime: [0, Z, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, Z],
    navy: [0, 0, 128],
    white: [Z, Z, Z],
    olive: [128, 128, 0],
    yellow: [Z, Z, 0],
    orange: [Z, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [Z, 0, 0],
    pink: [Z, 192, 203],
    cyan: [0, Z, Z],
    transparent: [Z, Z, Z, 0]
}, Lf = function(e, t, n) {
    return e += e < 0 ? 1 : e > 1 ? -1 : 0,
    (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * Z + .5 | 0
}, Rf = function(e, t, n) {
    var r = e ? Ou(e) ? [e >> 16, e >> 8 & Z, e & Z] : 0 : If.black, i, a, o, s, c, l, u, d, f, p;
    if (!r) {
        if (e.substr(-1) === `,` && (e = e.substr(0, e.length - 1)),
        If[e])
            r = If[e];
        else if (e.charAt(0) === `#`) {
            if (e.length < 6 && (i = e.charAt(1),
            a = e.charAt(2),
            o = e.charAt(3),
            e = `#` + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : ``)),
            e.length === 9)
                return r = parseInt(e.substr(1, 6), 16),
                [r >> 16, r >> 8 & Z, r & Z, parseInt(e.substr(7), 16) / 255];
            e = parseInt(e.substr(1), 16),
            r = [e >> 16, e >> 8 & Z, e & Z]
        } else if (e.substr(0, 3) === `hsl`) {
            if (r = p = e.match(Ru),
            !t)
                s = r[0] % 360 / 360,
                c = r[1] / 100,
                l = r[2] / 100,
                a = l <= .5 ? l * (c + 1) : l + c - l * c,
                i = l * 2 - a,
                r.length > 3 && (r[3] *= 1),
                r[0] = Lf(s + 1 / 3, i, a),
                r[1] = Lf(s, i, a),
                r[2] = Lf(s - 1 / 3, i, a);
            else if (~e.indexOf(`=`))
                return r = e.match(zu),
                n && r.length < 4 && (r[3] = 1),
                r
        } else
            r = e.match(Ru) || If.transparent;
        r = r.map(Number)
    }
    return t && !p && (i = r[0] / Z,
    a = r[1] / Z,
    o = r[2] / Z,
    u = Math.max(i, a, o),
    d = Math.min(i, a, o),
    l = (u + d) / 2,
    u === d ? s = c = 0 : (f = u - d,
    c = l > .5 ? f / (2 - u - d) : f / (u + d),
    s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4,
    s *= 60),
    r[0] = ~~(s + .5),
    r[1] = ~~(c * 100 + .5),
    r[2] = ~~(l * 100 + .5)),
    n && r.length < 4 && (r[3] = 1),
    r
}, zf = function(e) {
    var t = []
      , n = []
      , r = -1;
    return e.split(Vf).forEach(function(e) {
        var i = e.match(Bu) || [];
        t.push.apply(t, i),
        n.push(r += i.length + 1)
    }),
    t.c = n,
    t
}, Bf = function(e, t, n) {
    var r = ``, i = (e + r).match(Vf), a = t ? `hsla(` : `rgba(`, o = 0, s, c, l, u;
    if (!i)
        return e;
    if (i = i.map(function(e) {
        return (e = Rf(e, t, 1)) && a + (t ? e[0] + `,` + e[1] + `%,` + e[2] + `%,` + e[3] : e.join(`,`)) + `)`
    }),
    n && (l = zf(e),
    s = n.c,
    s.join(r) !== l.c.join(r)))
        for (c = e.replace(Vf, `1`).split(Bu),
        u = c.length - 1; o < u; o++)
            r += c[o] + (~s.indexOf(o) ? i.shift() || a + `0,0,0,0)` : (l.length ? l : i.length ? i : n).shift());
    if (!c)
        for (c = e.split(Vf),
        u = c.length - 1; o < u; o++)
            r += c[o] + i[o];
    return r + c[u]
}, Vf = function() {
    var e = `(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`, t;
    for (t in If)
        e += `|` + t + `\\b`;
    return RegExp(e + `)`, `gi`)
}(), Hf = /hsl[a]?\(/, Uf = function(e) {
    var t = e.join(` `), n;
    if (Vf.lastIndex = 0,
    Vf.test(t))
        return n = Hf.test(t),
        e[1] = Bf(e[1], n),
        e[0] = Bf(e[0], n, zf(e[1])),
        !0
}, Wf, Gf = function() {
    var e = Date.now, t = 500, n = 33, r = e(), i = r, a = 1e3 / 240, o = a, s = [], c, l, u, d, f, p, m = function u(m) {
        var h = e() - i, g = m === !0, _, v, y, b;
        if ((h > t || h < 0) && (r += h - n),
        i += h,
        y = i - r,
        _ = y - o,
        (_ > 0 || g) && (b = ++d.frame,
        f = y - d.time * 1e3,
        d.time = y /= 1e3,
        o += _ + (_ >= a ? 4 : a - _),
        v = 1),
        g || (c = l(u)),
        v)
            for (p = 0; p < s.length; p++)
                s[p](y, f, b, m)
    };
    return d = {
        time: 0,
        frame: 0,
        tick: function() {
            m(!0)
        },
        deltaRatio: function(e) {
            return f / (1e3 / (e || 60))
        },
        wake: function() {
            Zu && (!qu && Mu() && (Ku = qu = window,
            Ju = Ku.document || {},
            Yu.gsap = Jp,
            (Ku.gsapVersions ||= []).push(Jp.version),
            Qu(Xu || Ku.GreenSockGlobals || !Ku.gsap && Ku || {}),
            Pf.forEach(Ff)),
            u = typeof requestAnimationFrame < `u` && requestAnimationFrame,
            c && d.sleep(),
            l = u || function(e) {
                return setTimeout(e, o - d.time * 1e3 + 1 | 0)
            }
            ,
            Wf = 1,
            m(2))
        },
        sleep: function() {
            (u ? cancelAnimationFrame : clearTimeout)(c),
            Wf = 0,
            l = nd
        },
        lagSmoothing: function(e, r) {
            t = e || 1 / 0,
            n = Math.min(r || 33, t)
        },
        fps: function(e) {
            a = 1e3 / (e || 240),
            o = d.time * 1e3 + a
        },
        add: function(e, t, n) {
            var r = t ? function(t, n, i, a) {
                e(t, n, i, a),
                d.remove(r)
            }
            : e;
            return d.remove(e),
            s[n ? `unshift` : `push`](r),
            Kf(),
            r
        },
        remove: function(e, t) {
            ~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--
        },
        _listeners: s
    },
    d
}(), Kf = function() {
    return !Wf && Gf.wake()
}, Q = {}, qf = /^[\d.\-M][\d.\-,\s]/, Jf = /["']/g, Yf = function(e) {
    for (var t = {}, n = e.substr(1, e.length - 3).split(`:`), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++)
        s = n[i],
        o = i === a - 1 ? s.length : s.lastIndexOf(`,`),
        c = s.substr(0, o),
        t[r] = isNaN(c) ? c.replace(Jf, ``).trim() : +c,
        r = s.substr(o + 1).trim();
    return t
}, Xf = function(e) {
    var t = e.indexOf(`(`) + 1
      , n = e.indexOf(`)`)
      , r = e.indexOf(`(`, t);
    return e.substring(t, ~r && r < n ? e.indexOf(`)`, n + 1) : n)
}, Zf = function(e) {
    var t = (e + ``).split(`(`)
      , n = Q[t[0]];
    return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf(`{`) ? [Yf(t[1])] : Xf(e).split(`,`).map(Ed)) : Q._CE && qf.test(e) ? Q._CE(``, e) : n
}, Qf = function(e) {
    return function(t) {
        return 1 - e(1 - t)
    }
}, $f = function(e, t) {
    return e && (Du(e) ? e : Q[e] || Zf(e)) || t
}, ep = function(e, t, n, r) {
    n === void 0 && (n = function(e) {
        return 1 - t(1 - e)
    }
    ),
    r === void 0 && (r = function(e) {
        return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2
    }
    );
    var i = {
        easeIn: t,
        easeOut: n,
        easeInOut: r
    }, a;
    return vd(e, function(e) {
        for (var t in Q[e] = Yu[e] = i,
        Q[a = e.toLowerCase()] = n,
        i)
            Q[a + (t === `easeIn` ? `.in` : t === `easeOut` ? `.out` : `.inOut`)] = Q[e + `.` + t] = i[t]
    }),
    i
}, tp = function(e) {
    return function(t) {
        return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2
    }
}, np = function e(t, n, r) {
    var i = n >= 1 ? n : 1
      , a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1)
      , o = a / bu * (Math.asin(1 / i) || 0)
      , s = function(e) {
        return e === 1 ? 1 : i * 2 ** (-10 * e) * Tu((e - o) * a) + 1
    }
      , c = t === `out` ? s : t === `in` ? function(e) {
        return 1 - s(1 - e)
    }
    : tp(s);
    return a = bu / a,
    c.config = function(n, r) {
        return e(t, n, r)
    }
    ,
    c
}, rp = function e(t, n) {
    n === void 0 && (n = 1.70158);
    var r = function(e) {
        return e ? --e * e * ((n + 1) * e + n) + 1 : 0
    }
      , i = t === `out` ? r : t === `in` ? function(e) {
        return 1 - r(1 - e)
    }
    : tp(r);
    return i.config = function(n) {
        return e(t, n)
    }
    ,
    i
};
vd(`Linear,Quad,Cubic,Quart,Quint,Strong`, function(e, t) {
    var n = t < 5 ? t + 1 : t;
    ep(e + `,Power` + (n - 1), t ? function(e) {
        return e ** +n
    }
    : function(e) {
        return e
    }
    , function(e) {
        return 1 - (1 - e) ** n
    }, function(e) {
        return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2
    })
}),
Q.Linear.easeNone = Q.none = Q.Linear.easeIn,
ep(`Elastic`, np(`in`), np(`out`), np()),
(function(e, t) {
    var n = 1 / t
      , r = 2 * n
      , i = 2.5 * n
      , a = function(a) {
        return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375
    };
    ep(`Bounce`, function(e) {
        return 1 - a(1 - e)
    }, a)
}
)(7.5625, 2.75),
ep(`Expo`, function(e) {
    return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e)
}),
ep(`Circ`, function(e) {
    return -(Cu(1 - e * e) - 1)
}),
ep(`Sine`, function(e) {
    return e === 1 ? 1 : -wu(e * xu) + 1
}),
ep(`Back`, rp(`in`), rp(`out`), rp()),
Q.SteppedEase = Q.steps = Yu.SteppedEase = {
    config: function(e, t) {
        e === void 0 && (e = 1);
        var n = 1 / e
          , r = e + +!t
          , i = +!!t
          , a = 1 - X;
        return function(e) {
            return ((r * cf(0, a, e) | 0) + i) * n
        }
    }
},
gu.ease = Q[`quad.out`],
vd(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`, function(e) {
    return md += e + `,` + e + `Params,`
});
var ip = function(e, t) {
    this.id = Su++,
    e._gsap = this,
    this.target = e,
    this.harness = t,
    this.get = t ? t.get : _d,
    this.set = t ? t.getSetter : Tp
}
  , ap = function() {
    function e(e) {
        this.vars = e,
        this._delay = +e.delay || 0,
        (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0,
        this._yoyo = !!e.yoyo || !!e.yoyoEase),
        this._ts = 1,
        tf(this, +e.duration, 1, 1),
        this.data = e.data,
        Y && (this._ctx = Y,
        Y.data.push(this)),
        Wf || Gf.wake()
    }
    var t = e.prototype;
    return t.delay = function(e) {
        return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay),
        this._delay = e,
        this) : this._delay
    }
    ,
    t.duration = function(e) {
        return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur
    }
    ,
    t.totalDuration = function(e) {
        return arguments.length ? (this._dirty = 0,
        tf(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
    }
    ,
    t.totalTime = function(e, t) {
        if (Kf(),
        !arguments.length)
            return this._tTime;
        var n = this._dp;
        if (n && n.smoothChildTiming && this._ts) {
            for (Kd(this, e),
            !n._dp || n.parent || qd(n, this); n && n.parent; )
                n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0),
                n = n.parent;
            !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && Jd(this._dp, this, this._start - this._delay)
        }
        return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === X || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e),
        Td(this, e, t)),
        this
    }
    ,
    t.time = function(e, t) {
        return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + Hd(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time
    }
    ,
    t.totalProgress = function(e, t) {
        return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
    }
    ,
    t.progress = function(e, t) {
        return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + Hd(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0)
    }
    ,
    t.iteration = function(e, t) {
        var n = this.duration() + this._rDelay;
        return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? Ud(this._tTime, n) + 1 : 1
    }
    ,
    t.timeScale = function(e, t) {
        if (!arguments.length)
            return this._rts === -X ? 0 : this._rts;
        if (this._rts === e)
            return this;
        var n = this.parent && this._ts ? Wd(this.parent._time, this) : this._tTime;
        return this._rts = +e || 0,
        this._ts = this._ps || e === -X ? 0 : this._rts,
        this.totalTime(cf(-Math.abs(this._delay), this.totalDuration(), n), t !== !1),
        Gd(this),
        zd(this)
    }
    ,
    t.paused = function(e) {
        return arguments.length ? (this._ps !== e && (this._ps = e,
        e ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()),
        this._ts = this._act = 0) : (Kf(),
        this._ts = this._rts,
        this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== X && (this._tTime -= X)))),
        this) : this._ps
    }
    ,
    t.startTime = function(e) {
        if (arguments.length) {
            this._start = bd(e);
            var t = this.parent || this._dp;
            return t && (t._sort || !this.parent) && Jd(t, this, this._start - this._delay),
            this
        }
        return this._start
    }
    ,
    t.endTime = function(e) {
        return this._start + (ju(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    }
    ,
    t.rawTime = function(e) {
        var t = this.parent || this._dp;
        return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Wd(t.rawTime(e), this) : this._tTime : this._tTime
    }
    ,
    t.revert = function(e) {
        e === void 0 && (e = ad);
        var t = vu;
        return vu = e,
        wd(this) && (this.timeline && this.timeline.revert(e),
        this.totalTime(-.01, e.suppressEvents)),
        this.data !== `nested` && e.kill !== !1 && this.kill(),
        vu = t,
        this
    }
    ,
    t.globalTime = function(e) {
        for (var t = this, n = arguments.length ? e : t.rawTime(); t; )
            n = t._start + n / (Math.abs(t._ts) || 1),
            t = t._dp;
        return !this.parent && this._sat ? this._sat.globalTime(e) : n
    }
    ,
    t.repeat = function(e) {
        return arguments.length ? (this._repeat = e === 1 / 0 ? -2 : e,
        nf(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
    }
    ,
    t.repeatDelay = function(e) {
        if (arguments.length) {
            var t = this._time;
            return this._rDelay = e,
            nf(this),
            t ? this.time(t) : this
        }
        return this._rDelay
    }
    ,
    t.yoyo = function(e) {
        return arguments.length ? (this._yoyo = e,
        this) : this._yoyo
    }
    ,
    t.seek = function(e, t) {
        return this.totalTime(af(this, e), ju(t))
    }
    ,
    t.restart = function(e, t) {
        return this.play().totalTime(e ? -this._delay : 0, ju(t)),
        this._dur || (this._zTime = -X),
        this
    }
    ,
    t.play = function(e, t) {
        return e != null && this.seek(e, t),
        this.reversed(!1).paused(!1)
    }
    ,
    t.reverse = function(e, t) {
        return e != null && this.seek(e || this.totalDuration(), t),
        this.reversed(!0).paused(!1)
    }
    ,
    t.pause = function(e, t) {
        return e != null && this.seek(e, t),
        this.paused(!0)
    }
    ,
    t.resume = function() {
        return this.paused(!1)
    }
    ,
    t.reversed = function(e) {
        return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -X : 0)),
        this) : this._rts < 0
    }
    ,
    t.invalidate = function() {
        return this._initted = this._act = 0,
        this._zTime = -X,
        this
    }
    ,
    t.isActive = function() {
        var e = this.parent || this._dp, t = this._start, n;
        return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - X)
    }
    ,
    t.eventCallback = function(e, t, n) {
        var r = this.vars;
        return arguments.length > 1 ? (t ? (r[e] = t,
        n && (r[e + `Params`] = n),
        e === `onUpdate` && (this._onUpdate = t)) : delete r[e],
        this) : r[e]
    }
    ,
    t.then = function(e) {
        var t = this
          , n = t._prom;
        return new Promise(function(r) {
            var i = Du(e) ? e : Dd
              , a = function() {
                var e = t.then;
                t.then = null,
                n && n(),
                Du(i) && (i = i(t)) && (i.then || i === t) && (t.then = e),
                r(i),
                t.then = e
            };
            t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a
        }
        )
    }
    ,
    t.kill = function() {
        Mf(this)
    }
    ,
    e
}();
Od(ap.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -X,
    _prom: 0,
    _ps: !1,
    _rts: 1
});
var op = function(e) {
    mu(t, e);
    function t(t, n) {
        var r;
        return t === void 0 && (t = {}),
        r = e.call(this, t) || this,
        r.labels = {},
        r.smoothChildTiming = !!t.smoothChildTiming,
        r.autoRemoveChildren = !!t.autoRemoveChildren,
        r._sort = ju(t.sortChildren),
        Gu && Jd(t.parent || Gu, pu(r), n),
        t.reversed && r.reverse(),
        t.paused && r.paused(!0),
        t.scrollTrigger && Yd(pu(r), t.scrollTrigger),
        r
    }
    var n = t.prototype;
    return n.to = function(e, t, n) {
        return of(0, arguments, this),
        this
    }
    ,
    n.from = function(e, t, n) {
        return of(1, arguments, this),
        this
    }
    ,
    n.fromTo = function(e, t, n, r) {
        return of(2, arguments, this),
        this
    }
    ,
    n.set = function(e, t, n) {
        return t.duration = 0,
        t.parent = this,
        Nd(t).repeatDelay || (t.repeat = 0),
        t.immediateRender = !!t.immediateRender,
        new bp(e,t,af(this, n),1),
        this
    }
    ,
    n.call = function(e, t, n) {
        return Jd(this, bp.delayedCall(0, e, t), n)
    }
    ,
    n.staggerTo = function(e, t, n, r, i, a, o) {
        return n.duration = t,
        n.stagger = n.stagger || r,
        n.onComplete = a,
        n.onCompleteParams = o,
        n.parent = this,
        new bp(e,n,af(this, i)),
        this
    }
    ,
    n.staggerFrom = function(e, t, n, r, i, a, o) {
        return n.runBackwards = 1,
        Nd(n).immediateRender = ju(n.immediateRender),
        this.staggerTo(e, t, n, r, i, a, o)
    }
    ,
    n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
        return r.startAt = n,
        Nd(r).immediateRender = ju(r.immediateRender),
        this.staggerTo(e, t, r, i, a, o, s)
    }
    ,
    n.render = function(e, t, n) {
        var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : bd(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, _, v, y;
        if (this !== Gu && o > i && e >= 0 && (o = i),
        o !== this._tTime || n || s) {
            if (r !== this._time && a && (o += this._time - r,
            e += this._time - r),
            c = o,
            g = this._start,
            h = this._ts,
            p = !h,
            s && (a || (r = this._zTime),
            (e || !t) && (this._zTime = e)),
            this._repeat) {
                if (v = this._yoyo,
                f = a + this._rDelay,
                this._repeat < -1 && e < 0)
                    return this.totalTime(f * 100 + e, t, n);
                if (c = bd(o % f),
                o === i ? (d = this._repeat,
                c = a) : (_ = bd(o / f),
                d = ~~_,
                d && d === _ && (c = a,
                d--),
                c > a && (c = a)),
                _ = Ud(this._tTime, f),
                !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d),
                v && d & 1 && (c = a - c,
                y = 1),
                d !== _ && !this._lock) {
                    var b = v && _ & 1
                      , x = b === (v && d & 1);
                    if (d < _ && (b = !b),
                    r = b ? 0 : o % a ? a : o,
                    this._lock = 1,
                    this.render(r || (y ? 0 : bd(d * f)), t, !a)._lock = 0,
                    this._tTime = o,
                    !t && this.parent && jf(this, `onRepeat`),
                    this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1,
                    _ = d),
                    r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur,
                    i = this._tDur,
                    x && (this._lock = 2,
                    r = b ? a : -1e-4,
                    this.render(r, !0),
                    this.vars.repeatRefresh && !y && this.invalidate()),
                    this._lock = 0,
                    !this._ts && !p))
                        return this
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2 && (m = ef(this, bd(r), bd(c)),
            m && (o -= c - (c = m._start))),
            this._tTime = o,
            this._time = c,
            this._act = !!h,
            this._initted || (this._onUpdate = this.vars.onUpdate,
            this._initted = 1,
            this._zTime = e,
            r = 0),
            !r && o && a && !t && !_ && (jf(this, `onStart`),
            this._tTime !== o))
                return this;
            if (c >= r && e >= 0)
                for (l = this._first; l; ) {
                    if (u = l._next,
                    (l._act || c >= l._start) && l._ts && m !== l) {
                        if (l.parent !== this)
                            return this.render(e, t, n);
                        if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n),
                        c !== this._time || !this._ts && !p) {
                            m = 0,
                            u && (o += this._zTime = -X);
                            break
                        }
                    }
                    l = u
                }
            else {
                l = this._last;
                for (var S = e < 0 ? e : c; l; ) {
                    if (u = l._prev,
                    (l._act || S <= l._end) && l._ts && m !== l) {
                        if (l.parent !== this)
                            return this.render(e, t, n);
                        if (l.render(l._ts > 0 ? (S - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts, t, n || vu && wd(l)),
                        c !== this._time || !this._ts && !p) {
                            m = 0,
                            u && (o += this._zTime = S ? -X : X);
                            break
                        }
                    }
                    l = u
                }
            }
            if (m && !t && (this.pause(),
            m.render(c >= r ? 0 : -X)._zTime = c >= r ? 1 : -1,
            this._ts))
                return this._start = g,
                Gd(this),
                this.render(e, t, n);
            this._onUpdate && !t && jf(this, `onUpdate`, !0),
            (o === i && this._tTime >= this.totalDuration() || !o && r) && (g === this._start || Math.abs(h) !== Math.abs(this._ts)) && (this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && Ld(this, 1),
            !t && !(e < 0 && !r) && (o || r || !i) && (jf(this, o === i && e >= 0 ? `onComplete` : `onReverseComplete`, !0),
            this._prom && !(o < i && this.timeScale() > 0) && this._prom())))
        }
        return this
    }
    ,
    n.add = function(e, t) {
        var n = this;
        if (Ou(t) || (t = af(this, t, e)),
        !(e instanceof ap)) {
            if (Fu(e))
                return e.forEach(function(e) {
                    return n.add(e, t)
                }),
                this;
            if (Eu(e))
                return this.addLabel(e, t);
            if (Du(e))
                e = bp.delayedCall(0, e);
            else
                return this
        }
        return this === e ? this : Jd(this, e, t)
    }
    ,
    n.getChildren = function(e, t, n, r) {
        e === void 0 && (e = !0),
        t === void 0 && (t = !0),
        n === void 0 && (n = !0),
        r === void 0 && (r = -yu);
        for (var i = [], a = this._first; a; )
            a._start >= r && (a instanceof bp ? t && i.push(a) : (n && i.push(a),
            e && i.push.apply(i, a.getChildren(!0, t, n)))),
            a = a._next;
        return i
    }
    ,
    n.getById = function(e) {
        for (var t = this.getChildren(1, 1, 1), n = t.length; n--; )
            if (t[n].vars.id === e)
                return t[n]
    }
    ,
    n.remove = function(e) {
        return Eu(e) ? this.removeLabel(e) : Du(e) ? this.killTweensOf(e) : (e.parent === this && Id(this, e),
        e === this._recent && (this._recent = this._last),
        Rd(this))
    }
    ,
    n.totalTime = function(t, n) {
        return arguments.length ? (this._forcing = 1,
        !this._dp && this._ts && (this._start = bd(Gf.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))),
        e.prototype.totalTime.call(this, t, n),
        this._forcing = 0,
        this) : this._tTime
    }
    ,
    n.addLabel = function(e, t) {
        return this.labels[e] = af(this, t),
        this
    }
    ,
    n.removeLabel = function(e) {
        return delete this.labels[e],
        this
    }
    ,
    n.addPause = function(e, t, n) {
        var r = bp.delayedCall(0, t || nd, n);
        return r.data = `isPause`,
        this._hasPause = 1,
        Jd(this, r, af(this, e))
    }
    ,
    n.removePause = function(e) {
        var t = this._first;
        for (e = af(this, e); t; )
            t._start === e && t.data === `isPause` && Ld(t),
            t = t._next
    }
    ,
    n.killTweensOf = function(e, t, n) {
        for (var r = this.getTweensOf(e, n), i = r.length; i--; )
            dp !== r[i] && r[i].kill(e, t);
        return this
    }
    ,
    n.getTweensOf = function(e, t) {
        for (var n = [], r = mf(e), i = this._first, a = Ou(t), o; i; )
            i instanceof bp ? Sd(i._targets, r) && (a ? (!dp || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o),
            i = i._next;
        return n
    }
    ,
    n.tweenTo = function(e, t) {
        t ||= {};
        var n = this, r = af(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = bp.to(n, Od({
            ease: t.ease || `none`,
            lazy: !1,
            immediateRender: !1,
            time: r,
            overwrite: `auto`,
            duration: t.duration || Math.abs((r - (a && `time`in a ? a.time : n._time)) / n.timeScale()) || X,
            onStart: function() {
                if (n.pause(),
                !l) {
                    var e = t.duration || Math.abs((r - (a && `time`in a ? a.time : n._time)) / n.timeScale());
                    u._dur !== e && tf(u, e, 0, 1).render(u._time, !0, !0),
                    l = 1
                }
                o && o.apply(u, s || [])
            }
        }, t));
        return c ? u.render(0) : u
    }
    ,
    n.tweenFromTo = function(e, t, n) {
        return this.tweenTo(t, Od({
            startAt: {
                time: af(this, e)
            }
        }, n))
    }
    ,
    n.recent = function() {
        return this._recent
    }
    ,
    n.nextLabel = function(e) {
        return e === void 0 && (e = this._time),
        Af(this, af(this, e))
    }
    ,
    n.previousLabel = function(e) {
        return e === void 0 && (e = this._time),
        Af(this, af(this, e), 1)
    }
    ,
    n.currentLabel = function(e) {
        return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + X)
    }
    ,
    n.shiftChildren = function(e, t, n) {
        n === void 0 && (n = 0);
        var r = this._first, i = this.labels, a;
        for (e = bd(e); r; )
            r._start >= n && (r._start += e,
            r._end += e),
            r = r._next;
        if (t)
            for (a in i)
                i[a] >= n && (i[a] += e);
        return Rd(this)
    }
    ,
    n.invalidate = function(t) {
        var n = this._first;
        for (this._lock = 0; n; )
            n.invalidate(t),
            n = n._next;
        return e.prototype.invalidate.call(this, t)
    }
    ,
    n.clear = function(e) {
        e === void 0 && (e = !0);
        for (var t = this._first, n; t; )
            n = t._next,
            this.remove(t),
            t = n;
        return this._dp && (this._time = this._tTime = this._pTime = 0),
        e && (this.labels = {}),
        Rd(this)
    }
    ,
    n.totalDuration = function(e) {
        var t = 0, n = this, r = n._last, i = yu, a, o, s;
        if (arguments.length)
            return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
        if (n._dirty) {
            for (s = n.parent; r; )
                a = r._prev,
                r._dirty && r.totalDuration(),
                o = r._start,
                o > i && n._sort && r._ts && !n._lock ? (n._lock = 1,
                Jd(n, r, o - r._delay, 1)._lock = 0) : i = o,
                o < 0 && r._ts && (t -= o,
                (!s && !n._dp || s && s.smoothChildTiming) && (n._start += bd(o / n._ts),
                n._time -= o,
                n._tTime -= o),
                n.shiftChildren(-o, !1, -1 / 0),
                i = 0),
                r._end > t && r._ts && (t = r._end),
                r = a;
            tf(n, n === Gu && n._time > t ? n._time : t, 1, 1),
            n._dirty = 0
        }
        return n._tDur
    }
    ,
    t.updateRoot = function(e) {
        if (Gu._ts && (Td(Gu, Wd(e, Gu)),
        ld = Gf.frame),
        Gf.frame >= fd) {
            fd += hu.autoSleep || 120;
            var t = Gu._first;
            if ((!t || !t._ts) && hu.autoSleep && Gf._listeners.length < 2) {
                for (; t && !t._ts; )
                    t = t._next;
                t || Gf.sleep()
            }
        }
    }
    ,
    t
}(ap);
Od(op.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
});
var sp = function(e, t, n, r, i, a, o) {
    var s = new Pp(this._pt,e,t,0,1,Op,null,i), c = 0, l = 0, u, d, f, p, m, h, g, _;
    for (s.b = n,
    s.e = r,
    n += ``,
    r += ``,
    (g = ~r.indexOf(`random(`)) && (r = Df(r)),
    a && (_ = [n, r],
    a(_, e, t),
    n = _[0],
    r = _[1]),
    d = n.match(Vu) || []; u = Vu.exec(r); )
        p = u[0],
        m = r.substring(c, u.index),
        f ? f = (f + 1) % 5 : m.substr(-5) === `rgba(` && (f = 1),
        p !== d[l++] && (h = parseFloat(d[l - 1]) || 0,
        s._pt = {
            _next: s._pt,
            p: m || l === 1 ? m : `,`,
            s: h,
            c: p.charAt(1) === `=` ? xd(h, p) - h : parseFloat(p) - h,
            m: f && f < 4 ? Math.round : 0
        },
        c = Vu.lastIndex);
    return s.c = c < r.length ? r.substring(c, r.length) : ``,
    s.fp = o,
    (Hu.test(r) || g) && (s.e = 0),
    this._pt = s,
    s
}, cp = function(e, t, n, r, i, a, o, s, c, l) {
    Du(r) && (r = r(i || 0, e, a));
    var u = e[t], d = n === `get` ? Du(u) ? c ? e[t.indexOf(`set`) || !Du(e[`get` + t.substr(3)]) ? t : `get` + t.substr(3)](c) : e[t]() : u : n, f = Du(u) ? c ? Cp : Sp : xp, p;
    if (Eu(r) && (~r.indexOf(`random(`) && (r = Df(r)),
    r.charAt(1) === `=` && (p = xd(d, r) + (lf(d) || 0),
    (p || p === 0) && (r = p))),
    !l || d !== r || fp)
        return !isNaN(d * r) && r !== `` ? (p = new Pp(this._pt,e,t,+d || 0,r - (d || 0),typeof u == `boolean` ? Dp : Ep,0,f),
        c && (p.fp = c),
        o && p.modifier(o, this, e),
        this._pt = p) : (!u && !(t in e) && $u(t, r),
        sp.call(this, e, t, d, r, f, s || hu.stringFilter, c))
}, lp = function(e, t, n, r, i) {
    if (Du(e) && (e = _p(e, i, t, n, r)),
    !Au(e) || e.style && e.nodeType || Fu(e) || Pu(e))
        return Eu(e) ? _p(e, i, t, n, r) : e;
    var a = {}, o;
    for (o in e)
        a[o] = _p(e[o], i, t, n, r);
    return a
}, up = function(e, t, n, r, i, a) {
    var o, s, c, l;
    if (ud[e] && (o = new ud[e]).init(i, o.rawVars ? t[e] : lp(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new Pp(n._pt,i,e,0,1,o.render,o,0,o.priority),
    n !== Nf))
        for (c = n._ptLookup[n._targets.indexOf(i)],
        l = o._props.length; l--; )
            c[o._props[l]] = s;
    return o
}, dp, fp, pp = function e(t, n, r) {
    var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, h = t._startAt, g = t._targets, _ = t.parent, v = _ && _.data === `nested` ? _.vars.targets : g, y = t._overwrite === `auto` && !_u, b = t.timeline, x = i.easeReverse || d, S, C, w, T, E, D, O, k, A, j, M, ee, N;
    if (b && (!f || !a) && (a = `none`),
    t._ease = $f(a, gu.ease),
    t._rEase = x && ($f(x) || t._ease),
    t._from = !b && !!i.runBackwards,
    t._from && (t.ratio = 1),
    !b || f && !i.stagger) {
        if (k = g[0] ? gd(g[0]).harness : 0,
        ee = k && i[k.prop],
        S = Md(i, od),
        h && (h._zTime < 0 && h.progress(1),
        n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? id : rd),
        h._lazy = 0),
        o) {
            if (Ld(t._startAt = bp.set(g, Od({
                data: `isStart`,
                overwrite: !1,
                parent: _,
                immediateRender: !0,
                lazy: !h && ju(c),
                startAt: null,
                delay: 0,
                onUpdate: l && function() {
                    return jf(t, `onUpdate`)
                }
                ,
                stagger: 0
            }, o))),
            t._startAt._dp = 0,
            t._startAt._sat = t,
            n < 0 && (vu || !s && !p) && t._startAt.revert(id),
            s && m && n <= 0 && r <= 0) {
                n && (t._zTime = n);
                return
            }
        } else if (u && m && !h) {
            if (n && (s = !1),
            w = Od({
                overwrite: !1,
                data: `isFromStart`,
                lazy: s && !h && ju(c),
                immediateRender: s,
                stagger: 0,
                parent: _
            }, S),
            ee && (w[k.prop] = ee),
            Ld(t._startAt = bp.set(g, w)),
            t._startAt._dp = 0,
            t._startAt._sat = t,
            n < 0 && (vu ? t._startAt.revert(id) : t._startAt.render(-1, !0)),
            t._zTime = n,
            !s)
                e(t._startAt, X, X);
            else if (!n)
                return
        }
        for (t._pt = t._ptCache = 0,
        c = m && ju(c) || c && !m,
        C = 0; C < g.length; C++) {
            if (E = g[C],
            O = E._gsap || hd(g)[C]._gsap,
            t._ptLookup[C] = j = {},
            cd[O.id] && sd.length && Cd(),
            M = v === g ? C : v.indexOf(E),
            k && (A = new k).init(E, ee || S, t, M, v) !== !1 && (t._pt = T = new Pp(t._pt,E,A.name,0,1,A.render,A,0,A.priority),
            A._props.forEach(function(e) {
                j[e] = T
            }),
            A.priority && (D = 1)),
            !k || ee)
                for (w in S)
                    ud[w] && (A = up(w, S, t, M, E, v)) ? A.priority && (D = 1) : j[w] = T = cp.call(t, E, w, `get`, S[w], M, v, 0, i.stringFilter);
            t._op && t._op[C] && t.kill(E, t._op[C]),
            y && t._pt && (dp = t,
            Gu.killTweensOf(E, j, t.globalTime(n)),
            N = !t.parent,
            dp = 0),
            t._pt && c && (cd[O.id] = 1)
        }
        D && Np(t),
        t._onInit && t._onInit(t)
    }
    t._onUpdate = l,
    t._initted = (!t._op || t._pt) && !N,
    f && n <= 0 && b.render(yu, !0, !0)
}, mp = function(e, t, n, r, i, a, o, s) {
    var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
    if (!c)
        for (c = e._ptCache[t] = [],
        d = e._ptLookup,
        f = e._targets.length; f--; ) {
            if (l = d[f][t],
            l && l.d && l.d._pt)
                for (l = l.d._pt; l && l.p !== t && l.fp !== t; )
                    l = l._next;
            if (!l)
                return fp = 1,
                e.vars[t] = `+=0`,
                pp(e, o),
                fp = 0,
                s ? ed(t + ` not eligible for reset. Try splitting into individual properties`) : 1;
            c.push(l)
        }
    for (f = c.length; f--; )
        u = c[f],
        l = u._pt || u,
        l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c,
        l.c = n - l.s,
        u.e &&= yd(n) + lf(u.e),
        u.b &&= l.s + lf(u.b)
}, hp = function(e, t) {
    var n = e[0] ? gd(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
    if (!r)
        return t;
    for (a in i = Ad({}, t),
    r)
        if (a in i)
            for (s = r[a].split(`,`),
            o = s.length; o--; )
                i[s[o]] = i[a];
    return i
}, gp = function(e, t, n, r) {
    var i = t.ease || r || `power1.inOut`, a, o;
    if (Fu(t))
        o = n[e] || (n[e] = []),
        t.forEach(function(e, n) {
            return o.push({
                t: n / (t.length - 1) * 100,
                v: e,
                e: i
            })
        });
    else
        for (a in t)
            o = n[a] || (n[a] = []),
            a === `ease` || o.push({
                t: parseFloat(e),
                v: t[a],
                e: i
            })
}, _p = function(e, t, n, r, i) {
    return Du(e) ? e.call(t, n, r, i) : Eu(e) && ~e.indexOf(`random(`) ? Df(e) : e
}, vp = md + `repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`, yp = {};
vd(vp + `,id,stagger,delay,duration,paused,scrollTrigger`, function(e) {
    return yp[e] = 1
});
var bp = function(e) {
    mu(t, e);
    function t(t, n, r, i) {
        var a;
        typeof n == `number` && (r.duration = n,
        n = r,
        r = null),
        a = e.call(this, i ? n : Nd(n)) || this;
        var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, f = o.keyframes, p = o.defaults, m = o.scrollTrigger, h = n.parent || Gu, g = (Fu(t) || Pu(t) ? Ou(t[0]) : `length`in n) ? [t] : mf(t), _, v, y, b, x, S, C, w;
        if (a._targets = g.length ? hd(g) : ed(`GSAP target ` + t + ` not found. https://gsap.com`, !hu.nullTargetWarn) || [],
        a._ptLookup = [],
        a._overwrite = d,
        f || u || Nu(s) || Nu(c)) {
            n = a.vars;
            var T = n.easeReverse || n.yoyoEase;
            if (_ = a.timeline = new op({
                data: `nested`,
                defaults: p || {},
                targets: h && h.data === `nested` ? h.vars.targets : g
            }),
            _.kill(),
            _.parent = _._dp = pu(a),
            _._start = 0,
            u || Nu(s) || Nu(c)) {
                if (b = g.length,
                C = u && _f(u),
                Au(u))
                    for (x in u)
                        ~vp.indexOf(x) && (w ||= {},
                        w[x] = u[x]);
                for (v = 0; v < b; v++)
                    y = Md(n, yp),
                    y.stagger = 0,
                    T && (y.easeReverse = T),
                    w && Ad(y, w),
                    S = g[v],
                    y.duration = +_p(s, pu(a), v, S, g),
                    y.delay = (+_p(c, pu(a), v, S, g) || 0) - a._delay,
                    !u && b === 1 && y.delay && (a._delay = c = y.delay,
                    a._start += c,
                    y.delay = 0),
                    _.to(S, y, C ? C(v, S, g) : 0),
                    _._ease = Q.none;
                _.duration() ? s = c = 0 : a.timeline = 0
            } else if (f) {
                Nd(Od(_.vars.defaults, {
                    ease: `none`
                })),
                _._ease = $f(f.ease || n.ease || `none`);
                var E = 0, D, O, k;
                if (Fu(f))
                    f.forEach(function(e) {
                        return _.to(g, e, `>`)
                    }),
                    _.duration();
                else {
                    for (x in y = {},
                    f)
                        x === `ease` || x === `easeEach` || gp(x, f[x], y, f.easeEach);
                    for (x in y)
                        for (D = y[x].sort(function(e, t) {
                            return e.t - t.t
                        }),
                        E = 0,
                        v = 0; v < D.length; v++)
                            O = D[v],
                            k = {
                                ease: O.e,
                                duration: (O.t - (v ? D[v - 1].t : 0)) / 100 * s
                            },
                            k[x] = O.v,
                            _.to(g, k, E),
                            E += k.duration;
                    _.duration() < s && _.to({}, {
                        duration: s - _.duration()
                    })
                }
            }
            s || a.duration(s = _.duration())
        } else
            a.timeline = 0;
        return d === !0 && !_u && (dp = pu(a),
        Gu.killTweensOf(g),
        dp = 0),
        Jd(h, pu(a), r),
        n.reversed && a.reverse(),
        n.paused && a.paused(!0),
        (l || !s && !f && a._start === bd(h._time) && ju(l) && Vd(pu(a)) && h.data !== `nested`) && (a._tTime = -X,
        a.render(Math.max(0, -c) || 0)),
        m && Yd(pu(a), m),
        a
    }
    var n = t.prototype;
    return n.render = function(e, t, n) {
        var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - X && !o ? i : e < X ? 0 : e, c, l, u, d, f, p, m, h;
        if (!a)
            $d(this, e, t, n);
        else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
            if (c = s,
            h = this.timeline,
            this._repeat) {
                if (d = a + this._rDelay,
                this._repeat < -1 && o)
                    return this.totalTime(d * 100 + e, t, n);
                if (c = bd(s % d),
                s === i ? (u = this._repeat,
                c = a) : (f = bd(s / d),
                u = ~~f,
                u && u === f ? (c = a,
                u--) : c > a && (c = a)),
                p = this._yoyo && u & 1,
                p && (c = a - c),
                f = Ud(this._tTime, d),
                c === r && !n && this._initted && u === f)
                    return this._tTime = s,
                    this;
                u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1,
                this.render(bd(d * u), !0).invalidate()._lock = 0)
            }
            if (!this._initted) {
                if (Xd(this, o ? e : c, n, t, s))
                    return this._tTime = 0,
                    this;
                if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f))
                    return this;
                if (a !== this._dur)
                    return this.render(e, t, n)
            }
            if (this._rEase) {
                var g = c < r;
                if (g !== this._inv) {
                    var _ = g ? r : a - r;
                    this._inv = g,
                    this._from && (this.ratio = 1 - this.ratio),
                    this._invRatio = this.ratio,
                    this._invTime = r,
                    this._invRecip = _ ? (g ? -1 : 1) / _ : 0,
                    this._invScale = g ? -this.ratio : 1 - this.ratio,
                    this._invEase = g ? this._rEase : this._ease
                }
                this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip)
            } else
                this.ratio = m = this._ease(c / a);
            if (this._from && (this.ratio = m = 1 - m),
            this._tTime = s,
            this._time = c,
            !this._act && this._ts && (this._act = 1,
            this._lazy = 0),
            !r && s && !t && !f && (jf(this, `onStart`),
            this._tTime !== s))
                return this;
            for (l = this._pt; l; )
                l.r(m, l.d),
                l = l._next;
            h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e),
            this._onUpdate && !t && (o && Bd(this, e, t, n),
            jf(this, `onUpdate`)),
            this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && jf(this, `onRepeat`),
            (s === this._tDur || !s) && this._tTime === s && (o && !this._onUpdate && Bd(this, e, !0, !0),
            (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && Ld(this, 1),
            !t && !(o && !r) && (s || r || p) && (jf(this, s === i ? `onComplete` : `onReverseComplete`, !0),
            this._prom && !(s < i && this.timeScale() > 0) && this._prom()))
        }
        return this
    }
    ,
    n.targets = function() {
        return this._targets
    }
    ,
    n.invalidate = function(t) {
        return (!t || !this.vars.runBackwards) && (this._startAt = 0),
        this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0,
        this._ptLookup = [],
        this.timeline && this.timeline.invalidate(t),
        e.prototype.invalidate.call(this, t)
    }
    ,
    n.resetTo = function(e, t, n, r, i) {
        Wf || Gf.wake(),
        this._ts || this.play();
        var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
        return this._initted || pp(this, a),
        o = this._ease(a / this._dur),
        mp(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (Kd(this, 0),
        this.parent || Fd(this._dp, this, `_first`, `_last`, this._dp._sort ? `_start` : 0),
        this.render(0))
    }
    ,
    n.kill = function(e, t) {
        if (t === void 0 && (t = `all`),
        !e && (!t || t === `all`))
            return this._lazy = this._pt = 0,
            this.parent ? Mf(this) : this.scrollTrigger && this.scrollTrigger.kill(!!vu),
            this;
        if (this.timeline) {
            var n = this.timeline.totalDuration();
            return this.timeline.killTweensOf(e, t, dp && dp.vars.overwrite !== !0)._first || Mf(this),
            this.parent && n !== this.timeline.totalDuration() && tf(this, this._dur * this.timeline._tDur / n, 0, 1),
            this
        }
        var r = this._targets, i = e ? mf(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
        if ((!t || t === `all`) && Pd(r, i))
            return t === `all` && (this._pt = 0),
            Mf(this);
        for (s = this._op = this._op || [],
        t !== `all` && (Eu(t) && (d = {},
        vd(t, function(e) {
            return d[e] = 1
        }),
        t = d),
        t = hp(r, t)),
        p = r.length; p--; )
            if (~i.indexOf(r[p]))
                for (d in c = a[p],
                t === `all` ? (s[p] = t,
                u = c,
                l = {}) : (l = s[p] = s[p] || {},
                u = t),
                u)
                    f = c && c[d],
                    f && ((!(`kill`in f.d) || f.d.kill(d) === !0) && Id(this, f, `_pt`),
                    delete c[d]),
                    l !== `all` && (l[d] = 1);
        return this._initted && !this._pt && o && Mf(this),
        this
    }
    ,
    t.to = function(e, n) {
        return new t(e,n,arguments[2])
    }
    ,
    t.from = function(e, t) {
        return of(1, arguments)
    }
    ,
    t.delayedCall = function(e, n, r, i) {
        return new t(n,0,{
            immediateRender: !1,
            lazy: !1,
            overwrite: !1,
            delay: e,
            onComplete: n,
            onReverseComplete: n,
            onCompleteParams: r,
            onReverseCompleteParams: r,
            callbackScope: i
        })
    }
    ,
    t.fromTo = function(e, t, n) {
        return of(2, arguments)
    }
    ,
    t.set = function(e, n) {
        return n.duration = 0,
        n.repeatDelay || (n.repeat = 0),
        new t(e,n)
    }
    ,
    t.killTweensOf = function(e, t, n) {
        return Gu.killTweensOf(e, t, n)
    }
    ,
    t
}(ap);
Od(bp.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
}),
vd(`staggerTo,staggerFrom,staggerFromTo`, function(e) {
    bp[e] = function() {
        var t = new op
          , n = df.call(arguments, 0);
        return n.splice(e === `staggerFromTo` ? 5 : 4, 0, 0),
        t[e].apply(t, n)
    }
});
var xp = function(e, t, n) {
    return e[t] = n
}
  , Sp = function(e, t, n) {
    return e[t](n)
}
  , Cp = function(e, t, n, r) {
    return e[t](r.fp, n)
}
  , wp = function(e, t, n) {
    return e.setAttribute(t, n)
}
  , Tp = function(e, t) {
    return Du(e[t]) ? Sp : ku(e[t]) && e.setAttribute ? wp : xp
}
  , Ep = function(e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t)
}
  , Dp = function(e, t) {
    return t.set(t.t, t.p, !!(t.s + t.c * e), t)
}
  , Op = function(e, t) {
    var n = t._pt
      , r = ``;
    if (!e && t.b)
        r = t.b;
    else if (e === 1 && t.e)
        r = t.e;
    else {
        for (; n; )
            r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r,
            n = n._next;
        r += t.c
    }
    t.set(t.t, t.p, r, t)
}
  , kp = function(e, t) {
    for (var n = t._pt; n; )
        n.r(e, n.d),
        n = n._next
}
  , Ap = function(e, t, n, r) {
    for (var i = this._pt, a; i; )
        a = i._next,
        i.p === r && i.modifier(e, t, n),
        i = a
}
  , jp = function(e) {
    for (var t = this._pt, n, r; t; )
        r = t._next,
        t.p === e && !t.op || t.op === e ? Id(this, t, `_pt`) : t.dep || (n = 1),
        t = r;
    return !n
}
  , Mp = function(e, t, n, r) {
    r.mSet(e, t, r.m.call(r.tween, n, r.mt), r)
}
  , Np = function(e) {
    for (var t = e._pt, n, r, i, a; t; ) {
        for (n = t._next,
        r = i; r && r.pr > t.pr; )
            r = r._next;
        (t._prev = r ? r._prev : a) ? t._prev._next = t : i = t,
        (t._next = r) ? r._prev = t : a = t,
        t = n
    }
    e._pt = i
}
  , Pp = function() {
    function e(e, t, n, r, i, a, o, s, c) {
        this.t = t,
        this.s = r,
        this.c = i,
        this.p = n,
        this.r = a || Ep,
        this.d = o || this,
        this.set = s || xp,
        this.pr = c || 0,
        this._next = e,
        e && (e._prev = this)
    }
    var t = e.prototype;
    return t.modifier = function(e, t, n) {
        this.mSet = this.mSet || this.set,
        this.set = Mp,
        this.m = e,
        this.mt = n,
        this.tween = t
    }
    ,
    e
}();
vd(md + `parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`, function(e) {
    return od[e] = 1
}),
Yu.TweenMax = Yu.TweenLite = bp,
Yu.TimelineLite = Yu.TimelineMax = op,
Gu = new op({
    sortChildren: !1,
    defaults: gu,
    autoRemoveChildren: !0,
    id: `root`,
    smoothChildTiming: !0
}),
hu.stringFilter = Uf;
var Fp = []
  , Ip = {}
  , Lp = []
  , Rp = 0
  , zp = 0
  , Bp = function(e) {
    return (Ip[e] || Lp).map(function(e) {
        return e()
    })
}
  , Vp = function() {
    var e = Date.now()
      , t = [];
    e - Rp > 2 && (Bp(`matchMediaInit`),
    Fp.forEach(function(e) {
        var n = e.queries, r = e.conditions, i, a, o, s;
        for (a in n)
            i = Ku.matchMedia(n[a]).matches,
            i && (o = 1),
            i !== r[a] && (r[a] = i,
            s = 1);
        s && (e.revert(),
        o && t.push(e))
    }),
    Bp(`matchMediaRevert`),
    t.forEach(function(e) {
        return e.onMatch(e, function(t) {
            return e.add(null, t)
        })
    }),
    Rp = e,
    Bp(`matchMedia`))
}
  , Hp = function() {
    function e(e, t) {
        this.selector = t && hf(t),
        this.data = [],
        this._r = [],
        this.isReverted = !1,
        this.id = zp++,
        e && this.add(e)
    }
    var t = e.prototype;
    return t.add = function(e, t, n) {
        Du(e) && (n = t,
        t = e,
        e = Du);
        var r = this
          , i = function() {
            var e = Y, i = r.selector, a;
            return e && e !== r && e.data.push(r),
            n && (r.selector = hf(n)),
            Y = r,
            a = t.apply(r, arguments),
            Du(a) && r._r.push(a),
            Y = e,
            r.selector = i,
            r.isReverted = !1,
            a
        };
        return r.last = i,
        e === Du ? i(r, function(e) {
            return r.add(null, e)
        }) : e ? r[e] = i : i
    }
    ,
    t.ignore = function(e) {
        var t = Y;
        Y = null,
        e(this),
        Y = t
    }
    ,
    t.getTweens = function() {
        var t = [];
        return this.data.forEach(function(n) {
            return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof bp && !(n.parent && n.parent.data === `nested`) && t.push(n)
        }),
        t
    }
    ,
    t.clear = function() {
        this._r.length = this.data.length = 0
    }
    ,
    t.kill = function(e, t) {
        var n = this;
        if (e ? (function() {
            for (var t = n.getTweens(), r = n.data.length, i; r--; )
                i = n.data[r],
                i.data === `isFlip` && (i.revert(),
                i.getChildren(!0, !0, !1).forEach(function(e) {
                    return t.splice(t.indexOf(e), 1)
                }));
            for (t.map(function(e) {
                return {
                    g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -1 / 0,
                    t: e
                }
            }).sort(function(e, t) {
                return t.g - e.g || -1 / 0
            }).forEach(function(t) {
                return t.t.revert(e)
            }),
            r = n.data.length; r--; )
                i = n.data[r],
                i instanceof op ? i.data !== `nested` && (i.scrollTrigger && i.scrollTrigger.revert(),
                i.kill()) : !(i instanceof bp) && i.revert && i.revert(e);
            n._r.forEach(function(t) {
                return t(e, n)
            }),
            n.isReverted = !0
        }
        )() : this.data.forEach(function(e) {
            return e.kill && e.kill()
        }),
        this.clear(),
        t)
            for (var r = Fp.length; r--; )
                Fp[r].id === this.id && Fp.splice(r, 1)
    }
    ,
    t.revert = function(e) {
        this.kill(e || {})
    }
    ,
    e
}()
  , Up = function() {
    function e(e) {
        this.contexts = [],
        this.scope = e,
        Y && Y.data.push(this)
    }
    var t = e.prototype;
    return t.add = function(e, t, n) {
        Au(e) || (e = {
            matches: e
        });
        var r = new Hp(0,n || this.scope), i = r.conditions = {}, a, o, s;
        for (o in Y && !r.selector && (r.selector = Y.selector),
        this.contexts.push(r),
        t = r.add(`onMatch`, t),
        r.queries = e,
        e)
            o === `all` ? s = 1 : (a = Ku.matchMedia(e[o]),
            a && (Fp.indexOf(r) < 0 && Fp.push(r),
            (i[o] = a.matches) && (s = 1),
            a.addListener ? a.addListener(Vp) : a.addEventListener(`change`, Vp)));
        return s && t(r, function(e) {
            return r.add(null, e)
        }),
        this
    }
    ,
    t.revert = function(e) {
        this.kill(e || {})
    }
    ,
    t.kill = function(e) {
        this.contexts.forEach(function(t) {
            return t.kill(e, !0)
        })
    }
    ,
    e
}()
  , Wp = {
    registerPlugin: function() {
        [...arguments].forEach(function(e) {
            return Ff(e)
        })
    },
    timeline: function(e) {
        return new op(e)
    },
    getTweensOf: function(e, t) {
        return Gu.getTweensOf(e, t)
    },
    getProperty: function(e, t, n, r) {
        Eu(e) && (e = mf(e)[0]);
        var i = gd(e || {}).get
          , a = n ? Dd : Ed;
        return n === `native` && (n = ``),
        e && (t ? a((ud[t] && ud[t].get || i)(e, t, n, r)) : function(t, n, r) {
            return a((ud[t] && ud[t].get || i)(e, t, n, r))
        }
        )
    },
    quickSetter: function(e, t, n) {
        if (e = mf(e),
        e.length > 1) {
            var r = e.map(function(e) {
                return Jp.quickSetter(e, t, n)
            })
              , i = r.length;
            return function(e) {
                for (var t = i; t--; )
                    r[t](e)
            }
        }
        e = e[0] || {};
        var a = ud[t]
          , o = gd(e)
          , s = o.harness && (o.harness.aliases || {})[t] || t
          , c = a ? function(t) {
            var r = new a;
            Nf._pt = 0,
            r.init(e, n ? t + n : t, Nf, 0, [e]),
            r.render(1, r),
            Nf._pt && kp(1, Nf)
        }
        : o.set(e, s);
        return a ? c : function(t) {
            return c(e, s, n ? t + n : t, o, 1)
        }
    },
    quickTo: function(e, t, n) {
        var r, i = Jp.to(e, Od((r = {},
        r[t] = `+=0.1`,
        r.paused = !0,
        r.stagger = 0,
        r), n || {})), a = function(e, n, r) {
            return i.resetTo(t, e, n, r)
        };
        return a.tween = i,
        a
    },
    isTweening: function(e) {
        return Gu.getTweensOf(e, !0).length > 0
    },
    defaults: function(e) {
        return e && e.ease && (e.ease = $f(e.ease, gu.ease)),
        jd(gu, e || {})
    },
    config: function(e) {
        return jd(hu, e || {})
    },
    registerEffect: function(e) {
        var t = e.name
          , n = e.effect
          , r = e.plugins
          , i = e.defaults
          , a = e.extendTimeline;
        (r || ``).split(`,`).forEach(function(e) {
            return e && !ud[e] && !Yu[e] && ed(t + ` effect requires ` + e + ` plugin.`)
        }),
        dd[t] = function(e, t, r) {
            return n(mf(e), Od(t || {}, i), r)
        }
        ,
        a && (op.prototype[t] = function(e, n, r) {
            return this.add(dd[t](e, Au(n) ? n : (r = n) && {}, this), r)
        }
        )
    },
    registerEase: function(e, t) {
        Q[e] = $f(t)
    },
    parseEase: function(e, t) {
        return arguments.length ? $f(e, t) : Q
    },
    getById: function(e) {
        return Gu.getById(e)
    },
    exportRoot: function(e, t) {
        e === void 0 && (e = {});
        var n = new op(e), r, i;
        for (n.smoothChildTiming = ju(e.smoothChildTiming),
        Gu.remove(n),
        n._dp = 0,
        n._time = n._tTime = Gu._time,
        r = Gu._first; r; )
            i = r._next,
            (t || !(!r._dur && r instanceof bp && r.vars.onComplete === r._targets[0])) && Jd(n, r, r._start - r._delay),
            r = i;
        return Jd(Gu, n, 0),
        n
    },
    context: function(e, t) {
        return e ? new Hp(e,t) : Y
    },
    matchMedia: function(e) {
        return new Up(e)
    },
    matchMediaRefresh: function() {
        return Fp.forEach(function(e) {
            var t = e.conditions, n, r;
            for (r in t)
                t[r] && (t[r] = !1,
                n = 1);
            n && e.revert()
        }) || Vp()
    },
    addEventListener: function(e, t) {
        var n = Ip[e] || (Ip[e] = []);
        ~n.indexOf(t) || n.push(t)
    },
    removeEventListener: function(e, t) {
        var n = Ip[e]
          , r = n && n.indexOf(t);
        r >= 0 && n.splice(r, 1)
    },
    utils: {
        wrap: Tf,
        wrapYoyo: Ef,
        distribute: _f,
        random: bf,
        snap: yf,
        normalize: Cf,
        getUnit: lf,
        clamp: uf,
        splitColor: Rf,
        toArray: mf,
        selector: hf,
        mapRange: Of,
        pipe: xf,
        unitize: Sf,
        interpolate: kf,
        shuffle: gf
    },
    install: Qu,
    effects: dd,
    ticker: Gf,
    updateRoot: op.updateRoot,
    plugins: ud,
    globalTimeline: Gu,
    core: {
        PropTween: Pp,
        globals: td,
        Tween: bp,
        Timeline: op,
        Animation: ap,
        getCache: gd,
        _removeLinkedListItem: Id,
        reverting: function() {
            return vu
        },
        context: function(e) {
            return e && Y && (Y.data.push(e),
            e._ctx = Y),
            Y
        },
        suppressOverwrites: function(e) {
            return _u = e
        }
    }
};
vd(`to,from,fromTo,delayedCall,set,killTweensOf`, function(e) {
    return Wp[e] = bp[e]
}),
Gf.add(op.updateRoot),
Nf = Wp.to({}, {
    duration: 0
});
var Gp = function(e, t) {
    for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t; )
        n = n._next;
    return n
}
  , Kp = function(e, t) {
    var n = e._targets, r, i, a;
    for (r in t)
        for (i = n.length; i--; )
            a = e._ptLookup[i][r],
            (a &&= a.d) && (a._pt && (a = Gp(a, r)),
            a && a.modifier && a.modifier(t[r], e, n[i], r))
}
  , qp = function(e, t) {
    return {
        name: e,
        headless: 1,
        rawVars: 1,
        init: function(e, n, r) {
            r._onInit = function(e) {
                var r, i;
                if (Eu(n) && (r = {},
                vd(n, function(e) {
                    return r[e] = 1
                }),
                n = r),
                t) {
                    for (i in r = {},
                    n)
                        r[i] = t(n[i]);
                    n = r
                }
                Kp(e, n)
            }
        }
    }
}
  , Jp = Wp.registerPlugin({
    name: `attr`,
    init: function(e, t, n, r, i) {
        var a, o, s;
        for (a in this.tween = n,
        t)
            s = e.getAttribute(a) || ``,
            o = this.add(e, `setAttribute`, (s || 0) + ``, t[a], r, i, 0, 0, a),
            o.op = a,
            o.b = s,
            this._props.push(a)
    },
    render: function(e, t) {
        for (var n = t._pt; n; )
            vu ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d),
            n = n._next
    }
}, {
    name: `endArray`,
    headless: 1,
    init: function(e, t) {
        for (var n = t.length; n--; )
            this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1)
    }
}, qp(`roundProps`, vf), qp(`modifiers`), qp(`snap`, yf)) || Wp;
bp.version = op.version = Jp.version = `3.15.0`,
Zu = 1,
Mu() && Kf(),
Q.Power0,
Q.Power1,
Q.Power2,
Q.Power3,
Q.Power4,
Q.Linear,
Q.Quad,
Q.Cubic,
Q.Quart,
Q.Quint,
Q.Strong,
Q.Elastic,
Q.Back,
Q.SteppedEase,
Q.Bounce,
Q.Sine,
Q.Expo,
Q.Circ;
var Yp, Xp, Zp, Qp, $p, em, tm, nm = function() {
    return typeof window < `u`
}, rm = {}, im = 180 / Math.PI, am = Math.PI / 180, om = Math.atan2, sm = 1e8, cm = /([A-Z])/g, lm = /(left|right|width|margin|padding|x)/i, um = /[\s,\(]\S/, dm = {
    autoAlpha: `opacity,visibility`,
    scale: `scaleX,scaleY`,
    alpha: `opacity`
}, fm = function(e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
}, pm = function(e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
}, mm = function(e, t) {
    return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
}, hm = function(e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
}, gm = function(e, t) {
    var n = t.s + t.c * e;
    t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t)
}, _m = function(e, t) {
    return t.set(t.t, t.p, e ? t.e : t.b, t)
}, vm = function(e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : t.b, t)
}, ym = function(e, t, n) {
    return e.style[t] = n
}, bm = function(e, t, n) {
    return e.style.setProperty(t, n)
}, xm = function(e, t, n) {
    return e._gsap[t] = n
}, Sm = function(e, t, n) {
    return e._gsap.scaleX = e._gsap.scaleY = n
}, Cm = function(e, t, n, r, i) {
    var a = e._gsap;
    a.scaleX = a.scaleY = n,
    a.renderTransform(i, a)
}, wm = function(e, t, n, r, i) {
    var a = e._gsap;
    a[t] = n,
    a.renderTransform(i, a)
}, Tm = `transform`, Em = Tm + `Origin`, Dm = function e(t, n) {
    var r = this
      , i = this.target
      , a = i.style
      , o = i._gsap;
    if (t in rm && a) {
        if (this.tfm = this.tfm || {},
        t !== `transform`)
            t = dm[t] || t,
            ~t.indexOf(`,`) ? t.split(`,`).forEach(function(e) {
                return r.tfm[e] = Km(i, e)
            }) : this.tfm[t] = o.x ? o[t] : Km(i, t),
            t === Em && (this.tfm.zOrigin = o.zOrigin);
        else
            return dm.transform.split(`,`).forEach(function(t) {
                return e.call(r, t, n)
            });
        if (this.props.indexOf(Tm) >= 0)
            return;
        o.svg && (this.svgo = i.getAttribute(`data-svg-origin`),
        this.props.push(Em, n, ``)),
        t = Tm
    }
    (a || n) && this.props.push(t, n, a[t])
}, Om = function(e) {
    e.translate && (e.removeProperty(`translate`),
    e.removeProperty(`scale`),
    e.removeProperty(`rotate`))
}, km = function() {
    var e = this.props, t = this.target, n = t.style, r = t._gsap, i, a;
    for (i = 0; i < e.length; i += 3)
        e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === `--` ? e[i] : e[i].replace(cm, `-$1`).toLowerCase());
    if (this.tfm) {
        for (a in this.tfm)
            r[a] = this.tfm[a];
        r.svg && (r.renderTransform(),
        t.setAttribute(`data-svg-origin`, this.svgo || ``)),
        i = tm(),
        (!i || !i.isStart) && !n[Tm] && (Om(n),
        r.zOrigin && n[Em] && (n[Em] += ` ` + r.zOrigin + `px`,
        r.zOrigin = 0,
        r.renderTransform()),
        r.uncache = 1)
    }
}, Am = function(e, t) {
    var n = {
        target: e,
        props: [],
        revert: km,
        save: Dm
    };
    return e._gsap || Jp.core.getCache(e),
    t && e.style && e.nodeType && t.split(`,`).forEach(function(e) {
        return n.save(e)
    }),
    n
}, jm, Mm = function(e, t) {
    var n = Xp.createElementNS ? Xp.createElementNS((t || `http://www.w3.org/1999/xhtml`).replace(/^https/, `http`), e) : Xp.createElement(e);
    return n && n.style ? n : Xp.createElement(e)
}, Nm = function e(t, n, r) {
    var i = getComputedStyle(t);
    return i[n] || i.getPropertyValue(n.replace(cm, `-$1`).toLowerCase()) || i.getPropertyValue(n) || !r && e(t, Fm(n) || n, 1) || ``
}, Pm = `O,Moz,ms,Ms,Webkit`.split(`,`), Fm = function(e, t, n) {
    var r = (t || $p).style
      , i = 5;
    if (e in r && !n)
        return e;
    for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(Pm[i] + e in r); )
        ;
    return i < 0 ? null : (i === 3 ? `ms` : i >= 0 ? Pm[i] : ``) + e
}, Im = function() {
    nm() && window.document && (Yp = window,
    Xp = Yp.document,
    Zp = Xp.documentElement,
    $p = Mm(`div`) || {
        style: {}
    },
    Mm(`div`),
    Tm = Fm(Tm),
    Em = Tm + `Origin`,
    $p.style.cssText = `border-width:0;line-height:0;position:absolute;padding:0`,
    jm = !!Fm(`perspective`),
    tm = Jp.core.reverting,
    Qp = 1)
}, Lm = function(e) {
    var t = e.ownerSVGElement, n = Mm(`svg`, t && t.getAttribute(`xmlns`) || `http://www.w3.org/2000/svg`), r = e.cloneNode(!0), i;
    r.style.display = `block`,
    n.appendChild(r),
    Zp.appendChild(n);
    try {
        i = r.getBBox()
    } catch {}
    return n.removeChild(r),
    Zp.removeChild(n),
    i
}, Rm = function(e, t) {
    for (var n = t.length; n--; )
        if (e.hasAttribute(t[n]))
            return e.getAttribute(t[n])
}, zm = function(e) {
    var t, n;
    try {
        t = e.getBBox()
    } catch {
        t = Lm(e),
        n = 1
    }
    return t && (t.width || t.height) || n || (t = Lm(e)),
    t && !t.width && !t.x && !t.y ? {
        x: +Rm(e, [`x`, `cx`, `x1`]) || 0,
        y: +Rm(e, [`y`, `cy`, `y1`]) || 0,
        width: 0,
        height: 0
    } : t
}, Bm = function(e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && zm(e))
}, Vm = function(e, t) {
    if (t) {
        var n = e.style, r;
        t in rm && t !== Em && (t = Tm),
        n.removeProperty ? (r = t.substr(0, 2),
        (r === `ms` || t.substr(0, 6) === `webkit`) && (t = `-` + t),
        n.removeProperty(r === `--` ? t : t.replace(cm, `-$1`).toLowerCase())) : n.removeAttribute(t)
    }
}, Hm = function(e, t, n, r, i, a) {
    var o = new Pp(e._pt,t,n,0,1,a ? vm : _m);
    return e._pt = o,
    o.b = r,
    o.e = i,
    e._props.push(n),
    o
}, Um = {
    deg: 1,
    rad: 1,
    turn: 1
}, Wm = {
    grid: 1,
    flex: 1
}, Gm = function e(t, n, r, i) {
    var a = parseFloat(r) || 0, o = (r + ``).trim().substr((a + ``).length) || `px`, s = $p.style, c = lm.test(n), l = t.tagName.toLowerCase() === `svg`, u = (l ? `client` : `offset`) + (c ? `Width` : `Height`), d = 100, f = i === `px`, p = i === `%`, m, h, g, _;
    if (i === o || !a || Um[i] || Um[o])
        return a;
    if (o !== `px` && !f && (a = e(t, n, r, `px`)),
    _ = t.getCTM && Bm(t),
    (p || o === `%`) && (rm[n] || ~n.indexOf(`adius`)))
        return m = _ ? t.getBBox()[c ? `width` : `height`] : t[u],
        yd(p ? a / m * d : a / 100 * m);
    if (s[c ? `width` : `height`] = d + (f ? o : i),
    h = i !== `rem` && ~n.indexOf(`adius`) || i === `em` && t.appendChild && !l ? t : t.parentNode,
    _ && (h = (t.ownerSVGElement || {}).parentNode),
    (!h || h === Xp || !h.appendChild) && (h = Xp.body),
    g = h._gsap,
    g && p && g.width && c && g.time === Gf.time && !g.uncache)
        return yd(a / g.width * d);
    if (p && (n === `height` || n === `width`)) {
        var v = t.style[n];
        t.style[n] = d + i,
        m = t[u],
        v ? t.style[n] = v : Vm(t, n)
    } else
        (p || o === `%`) && !Wm[Nm(h, `display`)] && (s.position = Nm(t, `position`)),
        h === t && (s.position = `static`),
        h.appendChild($p),
        m = $p[u],
        h.removeChild($p),
        s.position = `absolute`;
    return c && p && (g = gd(h),
    g.time = Gf.time,
    g.width = h[u]),
    yd(f ? m * a / d : m && a ? d / m * a : 0)
}, Km = function(e, t, n, r) {
    var i;
    return Qp || Im(),
    t in dm && t !== `transform` && (t = dm[t],
    ~t.indexOf(`,`) && (t = t.split(`,`)[0])),
    rm[t] && t !== `transform` ? (i = ih(e, r),
    i = t === `transformOrigin` ? i.svg ? i.origin : ah(Nm(e, Em)) + ` ` + i.zOrigin + `px` : i[t]) : (i = e.style[t],
    (!i || i === `auto` || r || ~(i + ``).indexOf(`calc(`)) && (i = Zm[t] && Zm[t](e, t, n) || Nm(e, t) || _d(e, t) || +(t === `opacity`))),
    n && !~(i + ``).trim().indexOf(` `) ? Gm(e, t, i, n) + n : i
}, qm = function(e, t, n, r) {
    if (!n || n === `none`) {
        var i = Fm(t, e, 1)
          , a = i && Nm(e, i, 1);
        a && a !== n ? (t = i,
        n = a) : t === `borderColor` && (n = Nm(e, `borderTopColor`))
    }
    var o = new Pp(this._pt,e.style,t,0,1,Op), s = 0, c = 0, l, u, d, f, p, m, h, g, _, v, y, b;
    if (o.b = n,
    o.e = r,
    n += ``,
    r += ``,
    r.substring(0, 6) === `var(--` && (r = Nm(e, r.substring(4, r.indexOf(`)`)))),
    r === `auto` && (m = e.style[t],
    e.style[t] = r,
    r = Nm(e, t) || r,
    m ? e.style[t] = m : Vm(e, t)),
    l = [n, r],
    Uf(l),
    n = l[0],
    r = l[1],
    d = n.match(Bu) || [],
    b = r.match(Bu) || [],
    b.length) {
        for (; u = Bu.exec(r); )
            h = u[0],
            _ = r.substring(s, u.index),
            p ? p = (p + 1) % 5 : (_.substr(-5) === `rgba(` || _.substr(-5) === `hsla(`) && (p = 1),
            h !== (m = d[c++] || ``) && (f = parseFloat(m) || 0,
            y = m.substr((f + ``).length),
            h.charAt(1) === `=` && (h = xd(f, h) + y),
            g = parseFloat(h),
            v = h.substr((g + ``).length),
            s = Bu.lastIndex - v.length,
            v || (v = v || hu.units[t] || y,
            s === r.length && (r += v,
            o.e += v)),
            y !== v && (f = Gm(e, t, m, v) || 0),
            o._pt = {
                _next: o._pt,
                p: _ || c === 1 ? _ : `,`,
                s: f,
                c: g - f,
                m: p && p < 4 || t === `zIndex` ? Math.round : 0
            });
        o.c = s < r.length ? r.substring(s, r.length) : ``
    } else
        o.r = t === `display` && r === `none` ? vm : _m;
    return Hu.test(r) && (o.e = 0),
    this._pt = o,
    o
}, Jm = {
    top: `0%`,
    bottom: `100%`,
    left: `0%`,
    right: `100%`,
    center: `50%`
}, Ym = function(e) {
    var t = e.split(` `)
      , n = t[0]
      , r = t[1] || `50%`;
    return (n === `top` || n === `bottom` || r === `left` || r === `right`) && (e = n,
    n = r,
    r = e),
    t[0] = Jm[n] || n,
    t[1] = Jm[r] || r,
    t.join(` `)
}, Xm = function(e, t) {
    if (t.tween && t.tween._time === t.tween._dur) {
        var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
        if (i === `all` || i === !0)
            r.cssText = ``,
            s = 1;
        else
            for (i = i.split(`,`),
            c = i.length; --c > -1; )
                o = i[c],
                rm[o] && (s = 1,
                o = o === `transformOrigin` ? Em : Tm),
                Vm(n, o);
        s && (Vm(n, Tm),
        a && (a.svg && n.removeAttribute(`transform`),
        r.scale = r.rotate = r.translate = `none`,
        ih(n, 1),
        a.uncache = 1,
        Om(r)))
    }
}, Zm = {
    clearProps: function(e, t, n, r, i) {
        if (i.data !== `isFromStart`) {
            var a = e._pt = new Pp(e._pt,t,n,0,0,Xm);
            return a.u = r,
            a.pr = -10,
            a.tween = i,
            e._props.push(n),
            1
        }
    }
}, Qm = [1, 0, 0, 1, 0, 0], $m = {}, eh = function(e) {
    return e === `matrix(1, 0, 0, 1, 0, 0)` || e === `none` || !e
}, th = function(e) {
    var t = Nm(e, Tm);
    return eh(t) ? Qm : t.substr(7).match(zu).map(yd)
}, nh = function(e, t) {
    var n = e._gsap || gd(e), r = e.style, i = th(e), a, o, s, c;
    return n.svg && e.getAttribute(`transform`) ? (s = e.transform.baseVal.consolidate().matrix,
    i = [s.a, s.b, s.c, s.d, s.e, s.f],
    i.join(`,`) === `1,0,0,1,0,0` ? Qm : i) : (i === Qm && !e.offsetParent && e !== Zp && !n.svg && (s = r.display,
    r.display = `block`,
    a = e.parentNode,
    (!a || !e.offsetParent && !e.getBoundingClientRect().width) && (c = 1,
    o = e.nextElementSibling,
    Zp.appendChild(e)),
    i = th(e),
    s ? r.display = s : Vm(e, `display`),
    c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : Zp.removeChild(e))),
    t && i.length > 6 ? [i[0], i[1], i[4], i[5], i[12], i[13]] : i)
}, rh = function(e, t, n, r, i, a) {
    var o = e._gsap, s = i || nh(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(` `), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
    n ? s !== Qm && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S,
    w = y * (-p / S) + f / S * b - (f * _ - p * g) / S,
    y = C,
    b = w) : (x = zm(e),
    y = x.x + (~v[0].indexOf(`%`) ? y / 100 * x.width : y),
    b = x.y + (~(v[1] || v[0]).indexOf(`%`) ? b / 100 * x.height : b)),
    r || r !== !1 && o.smooth ? (g = y - c,
    _ = b - l,
    o.xOffset = u + (g * f + _ * m) - g,
    o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0,
    o.xOrigin = y,
    o.yOrigin = b,
    o.smooth = !!r,
    o.origin = t,
    o.originIsAbsolute = !!n,
    e.style[Em] = `0px 0px`,
    a && (Hm(a, o, `xOrigin`, c, y),
    Hm(a, o, `yOrigin`, l, b),
    Hm(a, o, `xOffset`, u, o.xOffset),
    Hm(a, o, `yOffset`, d, o.yOffset)),
    e.setAttribute(`data-svg-origin`, y + ` ` + b)
}, ih = function(e, t) {
    var n = e._gsap || new ip(e);
    if (`x`in n && !t && !n.uncache)
        return n;
    var r = e.style, i = n.scaleX < 0, a = `px`, o = `deg`, s = getComputedStyle(e), c = Nm(e, Em) || `0`, l = u = d = m = h = g = _ = v = y = 0, u, d, f = p = 1, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, ee, N, te, ne, re, ie, P, ae;
    return n.svg = !!(e.getCTM && Bm(e)),
    s.translate && ((s.translate !== `none` || s.scale !== `none` || s.rotate !== `none`) && (r[Tm] = (s.translate === `none` ? `` : `translate3d(` + (s.translate + ` 0 0`).split(` `).slice(0, 3).join(`, `) + `) `) + (s.rotate === `none` ? `` : `rotate(` + s.rotate + `) `) + (s.scale === `none` ? `` : `scale(` + s.scale.split(` `).join(`,`) + `) `) + (s[Tm] === `none` ? `` : s[Tm])),
    r.scale = r.rotate = r.translate = `none`),
    S = nh(e, n.svg),
    n.svg && (n.uncache ? (ee = e.getBBox(),
    c = n.xOrigin - ee.x + `px ` + (n.yOrigin - ee.y) + `px`,
    M = ``) : M = !t && e.getAttribute(`data-svg-origin`),
    rh(e, M || c, !!M || n.originIsAbsolute, n.smooth !== !1, S)),
    b = n.xOrigin || 0,
    x = n.yOrigin || 0,
    S !== Qm && (E = S[0],
    D = S[1],
    O = S[2],
    k = S[3],
    l = A = S[4],
    u = j = S[5],
    S.length === 6 ? (f = Math.sqrt(E * E + D * D),
    p = Math.sqrt(k * k + O * O),
    m = E || D ? om(D, E) * im : 0,
    _ = O || k ? om(O, k) * im + m : 0,
    _ && (p *= Math.abs(Math.cos(_ * am))),
    n.svg && (l -= b - (b * E + x * O),
    u -= x - (b * D + x * k))) : (ae = S[6],
    ie = S[7],
    te = S[8],
    ne = S[9],
    re = S[10],
    P = S[11],
    l = S[12],
    u = S[13],
    d = S[14],
    C = om(ae, re),
    h = C * im,
    C && (w = Math.cos(-C),
    T = Math.sin(-C),
    M = A * w + te * T,
    ee = j * w + ne * T,
    N = ae * w + re * T,
    te = A * -T + te * w,
    ne = j * -T + ne * w,
    re = ae * -T + re * w,
    P = ie * -T + P * w,
    A = M,
    j = ee,
    ae = N),
    C = om(-O, re),
    g = C * im,
    C && (w = Math.cos(-C),
    T = Math.sin(-C),
    M = E * w - te * T,
    ee = D * w - ne * T,
    N = O * w - re * T,
    P = k * T + P * w,
    E = M,
    D = ee,
    O = N),
    C = om(D, E),
    m = C * im,
    C && (w = Math.cos(C),
    T = Math.sin(C),
    M = E * w + D * T,
    ee = A * w + j * T,
    D = D * w - E * T,
    j = j * w - A * T,
    E = M,
    A = ee),
    h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0,
    g = 180 - g),
    f = yd(Math.sqrt(E * E + D * D + O * O)),
    p = yd(Math.sqrt(j * j + ae * ae)),
    C = om(A, j),
    _ = Math.abs(C) > 2e-4 ? C * im : 0,
    y = P ? 1 / (P < 0 ? -P : P) : 0),
    n.svg && (M = e.getAttribute(`transform`),
    n.forceCSS = e.setAttribute(`transform`, ``) || !eh(Nm(e, Tm)),
    M && e.setAttribute(`transform`, M))),
    Math.abs(_) > 90 && Math.abs(_) < 270 && (i ? (f *= -1,
    _ += m <= 0 ? 180 : -180,
    m += m <= 0 ? 180 : -180) : (p *= -1,
    _ += _ <= 0 ? 180 : -180)),
    t ||= n.uncache,
    n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a,
    n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a,
    n.z = d + a,
    n.scaleX = yd(f),
    n.scaleY = yd(p),
    n.rotation = yd(m) + o,
    n.rotationX = yd(h) + o,
    n.rotationY = yd(g) + o,
    n.skewX = _ + o,
    n.skewY = v + o,
    n.transformPerspective = y + a,
    (n.zOrigin = parseFloat(c.split(` `)[2]) || !t && n.zOrigin || 0) && (r[Em] = ah(c)),
    n.xOffset = n.yOffset = 0,
    n.force3D = hu.force3D,
    n.renderTransform = n.svg ? fh : jm ? dh : sh,
    n.uncache = 0,
    n
}, ah = function(e) {
    return (e = e.split(` `))[0] + ` ` + e[1]
}, oh = function(e, t, n) {
    var r = lf(t);
    return yd(parseFloat(t) + parseFloat(Gm(e, `x`, n + `px`, r))) + r
}, sh = function(e, t) {
    t.z = `0px`,
    t.rotationY = t.rotationX = `0deg`,
    t.force3D = 0,
    dh(e, t)
}, ch = `0deg`, lh = `0px`, uh = `) `, dh = function(e, t) {
    var n = t || this
      , r = n.xPercent
      , i = n.yPercent
      , a = n.x
      , o = n.y
      , s = n.z
      , c = n.rotation
      , l = n.rotationY
      , u = n.rotationX
      , d = n.skewX
      , f = n.skewY
      , p = n.scaleX
      , m = n.scaleY
      , h = n.transformPerspective
      , g = n.force3D
      , _ = n.target
      , v = n.zOrigin
      , y = ``
      , b = g === `auto` && e && e !== 1 || g === !0;
    if (v && (u !== ch || l !== ch)) {
        var x = parseFloat(l) * am, S = Math.sin(x), C = Math.cos(x), w;
        x = parseFloat(u) * am,
        w = Math.cos(x),
        a = oh(_, a, S * w * -v),
        o = oh(_, o, -Math.sin(x) * -v),
        s = oh(_, s, C * w * -v + v)
    }
    h !== lh && (y += `perspective(` + h + uh),
    (r || i) && (y += `translate(` + r + `%, ` + i + `%) `),
    (b || a !== lh || o !== lh || s !== lh) && (y += s !== lh || b ? `translate3d(` + a + `, ` + o + `, ` + s + `) ` : `translate(` + a + `, ` + o + uh),
    c !== ch && (y += `rotate(` + c + uh),
    l !== ch && (y += `rotateY(` + l + uh),
    u !== ch && (y += `rotateX(` + u + uh),
    (d !== ch || f !== ch) && (y += `skew(` + d + `, ` + f + uh),
    (p !== 1 || m !== 1) && (y += `scale(` + p + `, ` + m + uh),
    _.style[Tm] = y || `translate(0, 0)`
}, fh = function(e, t) {
    var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
    s = parseFloat(s),
    c = parseFloat(c),
    l = parseFloat(l),
    l && (l = parseFloat(l),
    c += l,
    s += l),
    s || c ? (s *= am,
    c *= am,
    b = Math.cos(s) * u,
    x = Math.sin(s) * u,
    S = Math.sin(s - c) * -d,
    C = Math.cos(s - c) * d,
    c && (l *= am,
    w = Math.tan(c - l),
    w = Math.sqrt(1 + w * w),
    S *= w,
    C *= w,
    l && (w = Math.tan(l),
    w = Math.sqrt(1 + w * w),
    b *= w,
    x *= w)),
    b = yd(b),
    x = yd(x),
    S = yd(S),
    C = yd(C)) : (b = u,
    C = d,
    x = S = 0),
    (v && !~(a + ``).indexOf(`px`) || y && !~(o + ``).indexOf(`px`)) && (v = Gm(f, `x`, a, `px`),
    y = Gm(f, `y`, o, `px`)),
    (p || m || h || g) && (v = yd(v + p - (p * b + m * S) + h),
    y = yd(y + m - (p * x + m * C) + g)),
    (r || i) && (w = f.getBBox(),
    v = yd(v + r / 100 * w.width),
    y = yd(y + i / 100 * w.height)),
    w = `matrix(` + b + `,` + x + `,` + S + `,` + C + `,` + v + `,` + y + `)`,
    f.setAttribute(`transform`, w),
    _ && (f.style[Tm] = w)
}, ph = function(e, t, n, r, i) {
    var a = 360, o = Eu(i), s = parseFloat(i) * (o && ~i.indexOf(`rad`) ? im : 1) - r, c = r + s + `deg`, l, u;
    return o && (l = i.split(`_`)[1],
    l === `short` && (s %= a,
    s !== s % (a / 2) && (s += s < 0 ? a : -a)),
    l === `cw` && s < 0 ? s = (s + a * sm) % a - ~~(s / a) * a : l === `ccw` && s > 0 && (s = (s - a * sm) % a - ~~(s / a) * a)),
    e._pt = u = new Pp(e._pt,t,n,r,s,pm),
    u.e = c,
    u.u = `deg`,
    e._props.push(n),
    u
}, mh = function(e, t) {
    for (var n in t)
        e[n] = t[n];
    return e
}, hh = function(e, t, n) {
    var r = mh({}, n._gsap), i = `perspective,force3D,transformOrigin,svgOrigin`, a = n.style, o, s, c, l, u, d, f, p;
    for (s in r.svg ? (c = n.getAttribute(`transform`),
    n.setAttribute(`transform`, ``),
    a[Tm] = t,
    o = ih(n, 1),
    Vm(n, Tm),
    n.setAttribute(`transform`, c)) : (c = getComputedStyle(n)[Tm],
    a[Tm] = t,
    o = ih(n, 1),
    a[Tm] = c),
    rm)
        c = r[s],
        l = o[s],
        c !== l && i.indexOf(s) < 0 && (f = lf(c),
        p = lf(l),
        u = f === p ? parseFloat(c) : Gm(n, s, c, p),
        d = parseFloat(l),
        e._pt = new Pp(e._pt,o,s,u,d - u,fm),
        e._pt.u = p || 0,
        e._props.push(s));
    mh(o, r)
};
vd(`padding,margin,Width,Radius`, function(e, t) {
    var n = `Top`
      , r = `Right`
      , i = `Bottom`
      , a = `Left`
      , o = (t < 3 ? [n, r, i, a] : [n + a, n + r, i + r, i + a]).map(function(n) {
        return t < 2 ? e + n : `border` + n + e
    });
    Zm[t > 1 ? `border` + e : e] = function(e, t, n, r, i) {
        var a, s;
        if (arguments.length < 4)
            return a = o.map(function(t) {
                return Km(e, t, n)
            }),
            s = a.join(` `),
            s.split(a[0]).length === 5 ? a[0] : s;
        a = (r + ``).split(` `),
        s = {},
        o.forEach(function(e, t) {
            return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0]
        }),
        e.init(t, s, i)
    }
});
var gh = {
    name: `css`,
    register: Im,
    targetTest: function(e) {
        return e.style && e.nodeType
    },
    init: function(e, t, n, r, i) {
        var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
        for (m in Qp || Im(),
        this.styles = this.styles || Am(e),
        C = this.styles.props,
        this.tween = n,
        t)
            if (m !== `autoRound` && (l = t[m],
            !(ud[m] && up(m, t, n, r, e, i)))) {
                if (f = typeof l,
                p = Zm[m],
                f === `function` && (l = l.call(n, r, e, i),
                f = typeof l),
                f === `string` && ~l.indexOf(`random(`) && (l = Df(l)),
                p)
                    p(this, e, m, l, n) && (S = 1);
                else if (m.substr(0, 2) === `--`)
                    c = (getComputedStyle(e).getPropertyValue(m) + ``).trim(),
                    l += ``,
                    Vf.lastIndex = 0,
                    Vf.test(c) || (h = lf(c),
                    g = lf(l),
                    g ? h !== g && (c = Gm(e, m, c, g) + g) : h && (l += h)),
                    this.add(o, `setProperty`, c, l, r, i, 0, 0, m),
                    a.push(m),
                    C.push(m, 0, o[m]);
                else if (f !== `undefined`) {
                    if (s && m in s ? (c = typeof s[m] == `function` ? s[m].call(n, r, e, i) : s[m],
                    Eu(c) && ~c.indexOf(`random(`) && (c = Df(c)),
                    lf(c + ``) || c === `auto` || (c += hu.units[m] || lf(Km(e, m)) || ``),
                    (c + ``).charAt(1) === `=` && (c = Km(e, m))) : c = Km(e, m),
                    d = parseFloat(c),
                    _ = f === `string` && l.charAt(1) === `=` && l.substr(0, 2),
                    _ && (l = l.substr(2)),
                    u = parseFloat(l),
                    m in dm && (m === `autoAlpha` && (d === 1 && Km(e, `visibility`) === `hidden` && u && (d = 0),
                    C.push(`visibility`, 0, o.visibility),
                    Hm(this, o, `visibility`, d ? `inherit` : `hidden`, u ? `inherit` : `hidden`, !u)),
                    m !== `scale` && m !== `transform` && (m = dm[m],
                    ~m.indexOf(`,`) && (m = m.split(`,`)[0]))),
                    v = m in rm,
                    v) {
                        if (this.styles.save(m),
                        w = l,
                        f === `string` && l.substring(0, 6) === `var(--`) {
                            if (l = Nm(e, l.substring(4, l.indexOf(`)`))),
                            l.substring(0, 5) === `calc(`) {
                                var T = e.style.perspective;
                                e.style.perspective = l,
                                l = Nm(e, `perspective`),
                                T ? e.style.perspective = T : Vm(e, `perspective`)
                            }
                            u = parseFloat(l)
                        }
                        if (y || (b = e._gsap,
                        b.renderTransform && !t.parseTransform || ih(e, t.parseTransform),
                        x = t.smoothOrigin !== !1 && b.smooth,
                        y = this._pt = new Pp(this._pt,o,Tm,0,1,b.renderTransform,b,0,-1),
                        y.dep = 1),
                        m === `scale`)
                            this._pt = new Pp(this._pt,b,`scaleY`,b.scaleY,(_ ? xd(b.scaleY, _ + u) : u) - b.scaleY || 0,fm),
                            this._pt.u = 0,
                            a.push(`scaleY`, m),
                            m += `X`;
                        else if (m === `transformOrigin`) {
                            C.push(Em, 0, o[Em]),
                            l = Ym(l),
                            b.svg ? rh(e, l, 0, x, 0, this) : (g = parseFloat(l.split(` `)[2]) || 0,
                            g !== b.zOrigin && Hm(this, b, `zOrigin`, b.zOrigin, g),
                            Hm(this, o, m, ah(c), ah(l)));
                            continue
                        } else if (m === `svgOrigin`) {
                            rh(e, l, 1, x, 0, this);
                            continue
                        } else if (m in $m) {
                            ph(this, b, m, d, _ ? xd(d, _ + l) : l);
                            continue
                        } else if (m === `smoothOrigin`) {
                            Hm(this, b, `smooth`, b.smooth, l);
                            continue
                        } else if (m === `force3D`) {
                            b[m] = l;
                            continue
                        } else if (m === `transform`) {
                            hh(this, l, e);
                            continue
                        }
                    } else
                        m in o || (m = Fm(m) || m);
                    if (v || (u || u === 0) && (d || d === 0) && !um.test(l) && m in o)
                        h = (c + ``).substr((d + ``).length),
                        u ||= 0,
                        g = lf(l) || (m in hu.units ? hu.units[m] : h),
                        h !== g && (d = Gm(e, m, c, g)),
                        this._pt = new Pp(this._pt,v ? b : o,m,d,(_ ? xd(d, _ + u) : u) - d,!v && (g === `px` || m === `zIndex`) && t.autoRound !== !1 ? gm : fm),
                        this._pt.u = g || 0,
                        v && w !== l ? (this._pt.b = c,
                        this._pt.e = w,
                        this._pt.r = hm) : h !== g && g !== `%` && (this._pt.b = c,
                        this._pt.r = mm);
                    else if (m in o)
                        qm.call(this, e, m, c, _ ? _ + l : l);
                    else if (m in e)
                        this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
                    else if (m !== `parseTransform`) {
                        $u(m, l);
                        continue
                    }
                    v || (m in o ? C.push(m, 0, o[m]) : typeof e[m] == `function` ? C.push(m, 2, e[m]()) : C.push(m, 1, c || e[m])),
                    a.push(m)
                }
            }
        S && Np(this)
    },
    render: function(e, t) {
        if (t.tween._time || !tm())
            for (var n = t._pt; n; )
                n.r(e, n.d),
                n = n._next;
        else
            t.styles.revert()
    },
    get: Km,
    aliases: dm,
    getSetter: function(e, t, n) {
        var r = dm[t];
        return r && r.indexOf(`,`) < 0 && (t = r),
        t in rm && t !== Em && (e._gsap.x || Km(e, `x`)) ? n && em === n ? t === `scale` ? Sm : xm : (em = n || {}) && (t === `scale` ? Cm : wm) : e.style && !ku(e.style[t]) ? ym : ~t.indexOf(`-`) ? bm : Tp(e, t)
    },
    core: {
        _removeProperty: Vm,
        _getMatrix: nh
    }
};
Jp.utils.checkPrefix = Fm,
Jp.core.getStyleSaver = Am,
(function(e, t, n, r) {
    var i = vd(e + `,` + t + `,` + n, function(e) {
        rm[e] = 1
    });
    vd(t, function(e) {
        hu.units[e] = `deg`,
        $m[e] = 1
    }),
    dm[i[13]] = e + `,` + t,
    vd(r, function(e) {
        var t = e.split(`:`);
        dm[t[1]] = i[t[0]]
    })
}
)(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`, `rotation,rotationX,rotationY,skewX,skewY`, `transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`, `0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),
vd(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`, function(e) {
    hu.units[e] = `px`
}),
Jp.registerPlugin(gh);
var $ = Jp.registerPlugin(gh) || Jp;
$.core.Tween;
var _h = 12
  , vh = `239, 68, 68`
  , yh = (e, t, n=vh) => {
    let r = document.createElement(`div`);
    return r.className = `particle`,
    r.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${n}, 1);
    box-shadow: 0 0 6px rgba(${n}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${e}px;
    top: ${t}px;
  `,
    r
}
  , bh = ({children: e, className: t=``, disableAnimations: n=!1, style: r, particleCount: i=_h, glowColor: a=vh, enableTilt: o=!0, clickEffect: s=!1, enableMagnetism: c=!1, onMouseEnter: l, onMouseLeave: u, onClick: d}) => {
    let f = (0,
    S.useRef)(null)
      , p = (0,
    S.useRef)([])
      , m = (0,
    S.useRef)([])
      , h = (0,
    S.useRef)(!1)
      , g = (0,
    S.useRef)([])
      , _ = (0,
    S.useRef)(!1)
      , v = (0,
    S.useRef)(null)
      , y = (0,
    S.useCallback)( () => {
        if (_.current || !f.current)
            return;
        let {width: e, height: t} = f.current.getBoundingClientRect();
        g.current = Array.from({
            length: i
        }, () => yh(Math.random() * e, Math.random() * t, a)),
        _.current = !0
    }
    , [i, a])
      , b = (0,
    S.useCallback)( () => {
        m.current.forEach(clearTimeout),
        m.current = [],
        v.current?.kill(),
        p.current.forEach(e => {
            $.to(e, {
                scale: 0,
                opacity: 0,
                duration: .3,
                ease: `back.in(1.7)`,
                onComplete: () => {
                    e.parentNode?.removeChild(e)
                }
            })
        }
        ),
        p.current = []
    }
    , [])
      , x = (0,
    S.useCallback)( () => {
        !f.current || !h.current || (_.current || y(),
        g.current.forEach( (e, t) => {
            let n = setTimeout( () => {
                if (!h.current || !f.current)
                    return;
                let t = e.cloneNode(!0);
                f.current.appendChild(t),
                p.current.push(t),
                $.fromTo(t, {
                    scale: 0,
                    opacity: 0
                }, {
                    scale: 1,
                    opacity: 1,
                    duration: .3,
                    ease: `back.out(1.7)`
                }),
                $.to(t, {
                    x: (Math.random() - .5) * 100,
                    y: (Math.random() - .5) * 100,
                    rotation: Math.random() * 360,
                    duration: 2 + Math.random() * 2,
                    ease: `none`,
                    repeat: -1,
                    yoyo: !0
                }),
                $.to(t, {
                    opacity: .3,
                    duration: 1.5,
                    ease: `power2.inOut`,
                    repeat: -1,
                    yoyo: !0
                })
            }
            , t * 100);
            m.current.push(n)
        }
        ))
    }
    , [y]);
    return (0,
    S.useEffect)( () => {
        if (n || !f.current)
            return;
        let e = f.current
          , t = () => {
            h.current = !0,
            x(),
            l?.(),
            o && $.to(e, {
                rotateX: 5,
                rotateY: 5,
                duration: .3,
                ease: `power2.out`,
                transformPerspective: 1e3
            })
        }
          , r = () => {
            h.current = !1,
            b(),
            u?.(),
            o && $.to(e, {
                rotateX: 0,
                rotateY: 0,
                duration: .3,
                ease: `power2.out`
            }),
            c && $.to(e, {
                x: 0,
                y: 0,
                duration: .3,
                ease: `power2.out`
            })
        }
          , i = t => {
            if (!o && !c)
                return;
            let n = e.getBoundingClientRect()
              , r = t.clientX - n.left
              , i = t.clientY - n.top
              , a = n.width / 2
              , s = n.height / 2;
            if (o) {
                let t = (i - s) / s * -10
                  , n = (r - a) / a * 10;
                $.to(e, {
                    rotateX: t,
                    rotateY: n,
                    duration: .1,
                    ease: `power2.out`,
                    transformPerspective: 1e3
                })
            }
            if (c) {
                let t = (r - a) * .05
                  , n = (i - s) * .05;
                v.current = $.to(e, {
                    x: t,
                    y: n,
                    duration: .3,
                    ease: `power2.out`
                })
            }
        }
          , p = t => {
            if (d?.(),
            !s)
                return;
            let n = e.getBoundingClientRect()
              , r = t.clientX - n.left
              , i = t.clientY - n.top
              , o = Math.max(Math.hypot(r, i), Math.hypot(r - n.width, i), Math.hypot(r, i - n.height), Math.hypot(r - n.width, i - n.height))
              , c = document.createElement(`div`);
            c.style.cssText = `
        position: absolute;
        width: ${o * 2}px;
        height: ${o * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${a}, 0.4) 0%, rgba(${a}, 0.2) 30%, transparent 70%);
        left: ${r - o}px;
        top: ${i - o}px;
        pointer-events: none;
        z-index: 1000;
      `,
            e.appendChild(c),
            $.fromTo(c, {
                scale: 0,
                opacity: 1
            }, {
                scale: 1,
                opacity: 0,
                duration: .8,
                ease: `power2.out`,
                onComplete: () => c.remove()
            })
        }
        ;
        return e.addEventListener(`mouseenter`, t),
        e.addEventListener(`mouseleave`, r),
        e.addEventListener(`mousemove`, i),
        e.addEventListener(`click`, p),
        () => {
            h.current = !1,
            e.removeEventListener(`mouseenter`, t),
            e.removeEventListener(`mouseleave`, r),
            e.removeEventListener(`mousemove`, i),
            e.removeEventListener(`click`, p),
            b()
        }
    }
    , [x, b, n, o, c, s, a, l, u, d]),
    (0,
    F.jsx)(`div`, {
        ref: f,
        className: `${t} particle-container`,
        style: {
            ...r,
            position: `relative`
        },
        children: e
    })
}
  , xh = ({text: e, as: t=`div`, typingSpeed: n=50, initialDelay: r=0, pauseDuration: i=2e3, deletingSpeed: a=30, loop: o=!0, className: s=``, showCursor: c=!0, hideCursorWhileTyping: l=!1, cursorCharacter: u=`|`, cursorClassName: d=``, cursorBlinkDuration: f=.5, textColors: p=[], variableSpeed: m, onSentenceComplete: h, startOnVisible: g=!1, reverseMode: _=!1, ...v}) => {
    let[y,b] = (0,
    S.useState)(``)
      , [x,C] = (0,
    S.useState)(0)
      , [w,T] = (0,
    S.useState)(!1)
      , [E,D] = (0,
    S.useState)(0)
      , [O,k] = (0,
    S.useState)(!g)
      , A = (0,
    S.useRef)(null)
      , j = (0,
    S.useRef)(null)
      , M = (0,
    S.useMemo)( () => Array.isArray(e) ? e : [e], [e])
      , ee = (0,
    S.useCallback)( () => {
        if (!m)
            return n;
        let {min: e, max: t} = m;
        return Math.random() * (t - e) + e
    }
    , [m, n])
      , N = () => p.length === 0 ? `inherit` : p[E % p.length];
    (0,
    S.useEffect)( () => {
        if (!g || !j.current)
            return;
        let e = new IntersectionObserver(e => {
            e.forEach(e => {
                e.isIntersecting && k(!0)
            }
            )
        }
        ,{
            threshold: .1
        });
        return e.observe(j.current),
        () => e.disconnect()
    }
    , [g]),
    (0,
    S.useEffect)( () => {
        c && A.current && ($.set(A.current, {
            opacity: 1
        }),
        $.to(A.current, {
            opacity: 0,
            duration: f,
            repeat: -1,
            yoyo: !0,
            ease: `power2.inOut`
        }))
    }
    , [c, f]),
    (0,
    S.useEffect)( () => {
        if (!O)
            return;
        let e, t = M[E], s = _ ? t.split(``).reverse().join(``) : t, c = () => {
            if (w)
                if (y === ``) {
                    if (T(!1),
                    E === M.length - 1 && !o)
                        return;
                    h && h(M[E], E),
                    D(e => (e + 1) % M.length),
                    C(0),
                    e = setTimeout( () => {}
                    , i)
                } else
                    e = setTimeout( () => {
                        b(e => e.slice(0, -1))
                    }
                    , a);
            else if (x < s.length)
                e = setTimeout( () => {
                    b(e => e + s[x]),
                    C(e => e + 1)
                }
                , m ? ee() : n);
            else if (M.length >= 1) {
                if (!o && E === M.length - 1)
                    return;
                e = setTimeout( () => {
                    T(!0)
                }
                , i)
            }
        }
        ;
        return x === 0 && !w && y === `` ? e = setTimeout(c, r) : c(),
        () => clearTimeout(e)
    }
    , [x, y, w, n, a, i, M, E, o, r, O, _, m, h]);
    let te = l && (x < M[E].length || w);
    return (0,
    S.createElement)(t, {
        ref: j,
        className: `text-type ${s}`,
        ...v
    }, (0,
    F.jsx)(`span`, {
        className: `text-type__content`,
        style: {
            color: N() || `inherit`
        },
        children: y
    }), c && (0,
    F.jsx)(`span`, {
        ref: A,
        className: `text-type__cursor ${d} ${te ? `text-type__cursor--hidden` : ``}`,
        children: u
    }))
}
  , Sh = [{
    id: `P_01`,
    name: `PAUSIFY`,
    category: `SYSTEMS`,
    status: `STABLE`,
    ver: `1.0.0`,
    primaryDescription: `An Android app that automatically pauses your music or videos when it hears you or someone else speaking. It uses AI to listen for human voices in real-time so you don't have to manually pause your media when someone talks to you.`,
    details: [`Hybrid VAD Pipeline (WebRTC + Silero VAD)`, `State-Machine Orchestration with SpeechStateMachine`, `System-Level Audio Control via AudioManager`, `Low-Latency Audio Processing with RingBuffer`],
    architecture: `Service-oriented architecture with VoiceMonitorService as orchestrator. Employs a producer-consumer pattern for real-time audio analysis with ONNX AI inference.`,
    metrics: {
        AI: `ONNX`,
        LATENCY: `Low`,
        BACKGROUND: `Full`
    },
    stack: [`Kotlin`, `ONNX Runtime`, `Silero VAD`, `WebRTC`],
    access: `PUBLIC`,
    github: `https://github.com/RohitKSahoo/Pausify`,
    images: [`/Pausify1.png`, `/Pausify2.png`, `/Pausify3.png`],
    featured: !0,
    whyItMatters: `Enhances hands-free productivity by using edge AI to automatically synchronize media playback with real-world interactions.`
}, {
    id: `P_02`,
    name: `SOSAFE`,
    category: `SECURITY`,
    status: `STABLE`,
    ver: `1.2.0`,
    primaryDescription: `A personal safety app designed for emergencies. It lets you stream your live location and audio to your trusted guardians. If you are in danger, it alerts them immediately and makes sure they can hear and see where you are, even if the internet is slow.`,
    details: [`Hybrid Audio Streaming (WebRTC + AAC chunking)`, `Dynamic WebRTC Signaling via Firestore`, `Persistent Foreground Architecture with WakeLocks`, `Critical Alerting System bypassing DND`],
    architecture: `Reactive, role-based architecture (Sender/Guardian) built with Jetpack Compose and Kotlin Coroutines. Employs a centralized Firestore-as-a-Bus pattern for state synchronization.`,
    metrics: {
        REDUNDANCY: `Multi-Mode`,
        LATENCY: `Sub-Second`,
        TRACKING: `High-Avail`
    },
    stack: [`Kotlin`, `Jetpack Compose`, `WebRTC`, `Firebase`],
    access: `PUBLIC`,
    github: `https://github.com/RohitKSahoo/sosafe`,
    images: [`/SoSafe1.png`, `/SoSafe2.png`, `/SoSafe3.png`, `/SoSafe4.png`],
    whyItMatters: `Bridges the reliability gap in personal safety technology by providing a redundant, forensic-ready architecture.`
}, {
    id: `P_03`,
    name: `AUTOCOMMITBOT`,
    category: `AUTOMATION`,
    status: `STABLE`,
    ver: `1.1.0`,
    primaryDescription: `A tool that automatically saves your code changes and writes meaningful commit messages using AI (Google's Gemini). It helps you keep a consistent coding history on GitHub without you having to manually type commit messages every time.`,
    details: [`AI-Powered Commit Generation with fallback chain`, `Secure Tokenless Auth via GitHub CLI`, `Secret Shield Detection for sensitive files`, `Two-Stage Background Execution on Windows`, `Simulated Developer Behavior (Natural Activity Mode)`],
    architecture: `Python-based CLI application orchestrating Git operations via subprocesses. Employs a two-stage background execution model with a silent network watcher and a minimized worker process via ShellExecuteW.`,
    metrics: {
        BACKGROUND: `Full`,
        OFFLINE: `Polling`,
        API: `Fallback`
    },
    stack: [`Python`, `GitHub CLI`, `Gemini API`, `Rich`],
    access: `PUBLIC`,
    github: `https://github.com/RohitKSahoo/auto-commit-bot`,
    images: [`/autocommitbot.png`],
    featured: !0,
    whyItMatters: `Bridges the gap between consistent contribution tracking and meaningful code history without sacrificing commit quality or security.`
}, {
    id: `P_04`,
    name: `SIFER`,
    category: `AUTOMATION`,
    status: `STABLE`,
    ver: `4.0.2`,
    primaryDescription: `An app that automatically changes your phone's sound profile based on where you are. For example, it can automatically put your phone on silent when you reach work or school, and turn the volume back up when you leave, using your GPS location.`,
    details: [`Low-Power Geofencing with Google Play Services`, `State-Aware Action Engine for overlapping zones`, `Deep System Integration with AudioManager`, `Privacy-Centric Mapping with OpenStreetMap`],
    architecture: `MVVM with an event-driven service layer. Persists zones via Room, delegates boundary detection to Android, and applies audio policies via ActionEngine.`,
    metrics: {
        BATTERY: `Optimized`,
        OFFLINE: `Full`,
        LATENCY: `Zero`
    },
    stack: [`Kotlin`, `Jetpack Compose`, `Room`, `Geofencing API`],
    access: `PUBLIC`,
    github: `https://github.com/RohitKSahoo/Sifer`,
    images: [`/Sifer1.png`, `/Sifer2.png`, `/Sifer3.png`],
    whyItMatters: `Eliminates the cognitive load of manual sound management by bridging the gap between location awareness and system-level configuration.`
}, {
    id: `P_05`,
    name: `MINIMAL NEW TAB`,
    category: `EXTENSION`,
    status: `STABLE`,
    ver: `1.0.0`,
    primaryDescription: `A browser extension that makes your new tab page look beautiful and useful. It adds a clean dashboard with a calendar, to-do list, timer, and notes, while keeping your data private and making the page load super fast.`,
    details: [`Dynamic backgrounds with real-time luminance analysis`, `Integrated sidebar with Calendar, Todo, Pomodoro, and Notes`, `Optimized asset management using IndexedDB`],
    architecture: `Manifest V3 Chrome Extension with zero server dependency. Utilizes DOM for UI, 2D Canvas for physics, and WebGL for fluid dynamics.`,
    metrics: {
        OFFLINE: `Full`,
        RENDER: `WebGL`,
        MEDIA: `Optimized`
    },
    stack: [`JavaScript`, `HTML5`, `CSS3`, `WebGL`],
    access: `PUBLIC`,
    github: `https://github.com/RohitKSahoo/Minimal_Tab`,
    images: [`/minimaltab1.png`, `/minimaltab2.png`],
    whyItMatters: `Provides a privacy-respecting, highly performant hub with sophisticated local media handling and dynamic UI adaptation.`
}]
  , Ch = {
    enter: e => ({
        x: e > 0 ? 300 : -300,
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: e => ({
        zIndex: 0,
        x: e > 0 ? -300 : 300,
        opacity: 0
    })
}
  , wh = {
    enter: e => ({
        x: e > 0 ? 500 : -500,
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: e => ({
        zIndex: 0,
        x: e > 0 ? -500 : 500,
        opacity: 0
    })
}
  , Th = {
    enter: e => ({
        x: e > 0 ? `100%` : `-100%`,
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: e => ({
        zIndex: 0,
        x: e > 0 ? `-100%` : `100%`,
        opacity: 0
    })
}
  , Eh = () => {
    let[e,t] = S.useState(null)
      , n = Sh.find(t => t.id === e) || Sh[0]
      , r = S.useRef(null)
      , i = S.useRef(null)
      , [[a,o],s] = S.useState([0, 0])
      , [c,l] = S.useState(!1)
      , [u,d] = S.useState(null)
      , [[f,p],m] = S.useState([0, 0])
      , [h,g] = S.useState(!1)
      , [_,v] = S.useState(0);
    S.useEffect( () => {
        let t = document.querySelector(`.custom-scrollbar`);
        if (t) {
            let n = t.style.scrollBehavior;
            t.style.scrollBehavior = `auto`,
            t.scrollTop = 0;
            let r = setTimeout( () => {
                t.style.scrollBehavior = n,
                e && i.current && i.current.scrollIntoView({
                    behavior: `auto`
                })
            }
            , 50);
            return () => clearTimeout(r)
        } else
            window.scrollTo(0, 0),
            e && i.current && i.current.scrollIntoView({
                behavior: `auto`
            })
    }
    , [e]);
    let y = S.useMemo( () => !n.images || n.images.length === 0 ? 0 : (a % n.images.length + n.images.length) % n.images.length, [a, n.images]);
    S.useEffect( () => {
        s([0, 0]),
        l(!1),
        g(!0),
        v(0);
        let e = setInterval( () => {
            v(t => t >= 100 ? (clearInterval(e),
            100) : t + 1)
        }
        , 15)
          , t = setTimeout( () => g(!1), 2e3);
        return () => {
            clearTimeout(t),
            clearInterval(e)
        }
    }
    , [e]);
    let b = S.useCallback(e => {
        s([a + e, e])
    }
    , [a]);
    S.useEffect( () => {
        if (!n.images || n.images.length <= 1 || c)
            return;
        let e = setInterval( () => {
            b(1)
        }
        , 3e3);
        return () => clearInterval(e)
    }
    , [n.images, b, c]),
    S.useEffect( () => {
        if (u === null)
            return;
        let e = e => {
            e.key === `ArrowLeft` ? m(e => [e[0] - 1, -1]) : e.key === `ArrowRight` ? m(e => [e[0] + 1, 1]) : e.key === `Escape` && d(null)
        }
        ;
        return window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
    }
    , [u]);
    let x = e => [(0,
    F.jsxs)(`div`, {
        className: `w-full h-full flex flex-col items-center justify-center p-2 bg-[#0c0c0c] text-[var(--theme-accent)] overflow-hidden font-satoshi`,
        children: [(0,
        F.jsxs)(`div`, {
            className: `w-full flex justify-between items-center opacity-40 mb-1`,
            children: [(0,
            F.jsxs)(`span`, {
                className: `text-[0.5rem] font-medium tracking-wider`,
                children: [`TRACE_0x`, e.id.slice(-2)]
            }), (0,
            F.jsx)(se, {
                size: 6
            })]
        }), (0,
        F.jsx)(`div`, {
            className: `w-full h-px bg-[var(--theme-accent)]/20 mb-1`
        }), (0,
        F.jsxs)(`div`, {
            className: `flex flex-col gap-0.5 w-full opacity-60 text-[0.5rem]`,
            children: [(0,
            F.jsxs)(`span`, {
                children: [`>>`, ` PINIT_CORE...`]
            }), (0,
            F.jsxs)(`span`, {
                children: [`>>`, ` SYSCALL_01_OK`]
            }), (0,
            F.jsxs)(`span`, {
                children: [`>>`, ` UPLINK_READY`]
            })]
        })]
    }, `1`), (0,
    F.jsxs)(`div`, {
        className: `w-full h-full flex items-center justify-center bg-black relative`,
        children: [(0,
        F.jsx)(`img`, {
            src: e.images[0],
            className: `w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500`,
            alt: `Preview`
        }), (0,
        F.jsx)(`div`, {
            className: `absolute inset-0 bg-black/40`
        }), (0,
        F.jsx)(`div`, {
            className: `absolute top-1 left-1 px-1.5 py-0.5 bg-red-500 text-white text-[0.5rem] font-bold font-satoshi uppercase rounded`,
            children: `LIVE`
        })]
    }, `2`), (0,
    F.jsxs)(`div`, {
        className: `w-full h-full flex flex-col items-center justify-center p-2 bg-[#0c0c0c] border border-red-500/20`,
        children: [(0,
        F.jsx)(ie, {
            size: 14,
            className: `text-red-500 mb-1`
        }), (0,
        F.jsx)(`span`, {
            className: `text-[0.5rem] font-bold font-satoshi text-white/40 tracking-wider`,
            children: `EXECUTABLE`
        })]
    }, `3`)];
    return (0,
    F.jsx)(Ee, {
        mode: `wait`,
        children: e ? (0,
        F.jsxs)(J.div, {
            ref: i,
            initial: {
                opacity: 0,
                scale: 1.02
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            exit: {
                opacity: 0,
                scale: .98
            },
            className: `flex flex-col gap-6 font-inter`,
            children: [(0,
            F.jsxs)(`div`, {
                className: `flex justify-between items-center border-b border-white/5 pb-4`,
                children: [(0,
                F.jsxs)(`button`, {
                    onClick: () => t(null),
                    className: `flex items-center gap-2 text-white/50 hover:text-white transition-colors text-xs font-satoshi font-medium tracking-wider`,
                    children: [(0,
                    F.jsx)(E, {
                        size: 14
                    }), (0,
                    F.jsx)(`span`, {
                        children: `SYSTEM_BACK`
                    })]
                }), (0,
                F.jsxs)(`a`, {
                    href: n.github,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `flex items-center gap-2 px-4 py-2 bg-[#1a0a0a] text-red-500 border border-red-500/20 rounded-lg text-xs font-bold font-satoshi uppercase tracking-wider hover:bg-red-500/10 transition-all`,
                    children: [(0,
                    F.jsx)(M, {
                        size: 14
                    }), (0,
                    F.jsx)(`span`, {
                        children: `VIEW SOURCE`
                    })]
                })]
            }), (0,
            F.jsxs)(`div`, {
                className: `flex-1 flex flex-col lg:flex-row gap-8 lg:gap-10 min-h-0`,
                children: [(0,
                F.jsxs)(`div`, {
                    className: `flex-[1.2] flex flex-col gap-6`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        children: [(0,
                        F.jsx)(`h2`, {
                            className: `text-3xl sm:text-4xl lg:text-6xl font-bold font-satoshi tracking-tight text-white mb-3 break-words`,
                            children: n.name
                        }), (0,
                        F.jsx)(`div`, {
                            className: `w-10 h-0.5 bg-red-500 mb-4`
                        }), (0,
                        F.jsx)(`div`, {
                            className: `flex flex-wrap gap-1.5 mb-4`,
                            children: n.stack.map(e => (0,
                            F.jsx)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-red-500 border border-red-500/20 bg-red-500/5 px-2 py-0.5 rounded uppercase tracking-wider`,
                                children: e
                            }, e))
                        }), (0,
                        F.jsx)(`p`, {
                            className: `text-base text-white/60 max-w-lg leading-relaxed font-inter`,
                            children: n.primaryDescription
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `flex flex-row gap-2 sm:gap-4 w-full`,
                        children: Object.entries(n.metrics).map( ([e,t]) => {
                            let n = se;
                            return (e === `LATENCY` || e === `SYNC_LATENCY` || e === `UI_LATENCY`) && (n = se),
                            e === `RELIABILITY` && (n = re),
                            (e === `STABILITY` || e === `FAILOVER`) && (n = P),
                            (0,
                            F.jsxs)(`div`, {
                                className: `p-3 sm:p-4 bg-[#0d0d0d] border border-white/5 rounded-xl flex flex-col sm:flex-row items-center gap-2 sm:gap-4 flex-1 min-w-0`,
                                children: [(0,
                                F.jsx)(`div`, {
                                    className: `p-2 bg-red-500/10 text-red-500 rounded-lg shrink-0`,
                                    children: (0,
                                    F.jsx)(n, {
                                        size: 16,
                                        className: `sm:w-4 sm:h-4`
                                    })
                                }), (0,
                                F.jsxs)(`div`, {
                                    className: `text-center sm:text-left min-w-0`,
                                    children: [(0,
                                    F.jsx)(`span`, {
                                        className: `text-[0.6rem] sm:text-[0.65rem] font-satoshi font-medium text-white/30 uppercase block mb-0.5 tracking-wider truncate`,
                                        children: e
                                    }), (0,
                                    F.jsx)(`span`, {
                                        className: `text-sm sm:text-sm font-bold font-satoshi text-white truncate`,
                                        children: t
                                    })]
                                })]
                            }, e)
                        }
                        )
                    }), (0,
                    F.jsxs)(`div`, {
                        children: [(0,
                        F.jsx)(`span`, {
                            className: `text-[0.65rem] font-satoshi font-medium text-white/30 uppercase block mb-3 tracking-wider`,
                            children: `Core Capabilities`
                        }), (0,
                        F.jsx)(`ul`, {
                            className: `space-y-2 font-inter`,
                            children: n.details.map( (e, t) => (0,
                            F.jsxs)(`li`, {
                                className: `text-sm text-white/60 flex items-start gap-3`,
                                children: [(0,
                                F.jsx)(`div`, {
                                    className: `w-1.5 h-1.5 mt-1.5 bg-red-500 rounded-full shrink-0`
                                }), (0,
                                F.jsx)(`span`, {
                                    children: e
                                })]
                            }, t))
                        })]
                    })]
                }), (0,
                F.jsx)(`div`, {
                    className: `flex-1 min-h-0 relative flex justify-center`,
                    children: n.images && n.images.length > 0 ? [`PAUSIFY`, `SOSAFE`, `SIFER`].some(e => n.name.toUpperCase().includes(e)) ? (0,
                    F.jsxs)(`div`, {
                        className: `relative border-[8px] border-[#1a1a1a] bg-[#0d0d0d] rounded-[1.5rem] h-[670px] w-[300px] shadow-2xl overflow-hidden transform lg:translate-x-20 translate-x-0`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `absolute top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0a0a0a] rounded-full z-10 flex items-center justify-center border border-[#222]`,
                            children: (0,
                            F.jsx)(`div`, {
                                className: `w-1.5 h-1.5 bg-[#151515] rounded-full`
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `w-full h-full overflow-hidden flex items-center justify-center bg-black relative`,
                            onMouseEnter: () => l(!0),
                            onMouseLeave: () => l(!1),
                            children: [(0,
                            F.jsx)(Ee, {
                                mode: `popLayout`,
                                initial: !1,
                                custom: o,
                                children: (0,
                                F.jsx)(J.img, {
                                    src: n.images[y],
                                    custom: o,
                                    variants: Ch,
                                    initial: `enter`,
                                    animate: `center`,
                                    exit: `exit`,
                                    transition: {
                                        type: `spring`,
                                        stiffness: 300,
                                        damping: 30
                                    },
                                    drag: `x`,
                                    dragConstraints: {
                                        left: 0,
                                        right: 0
                                    },
                                    onDragEnd: (e, t) => {
                                        t.offset.x < -50 ? b(1) : t.offset.x > 50 && b(-1)
                                    }
                                    ,
                                    onClick: () => {
                                        d(y),
                                        m([y, 0])
                                    }
                                    ,
                                    className: `absolute w-full h-full object-cover cursor-pointer cursor-target`,
                                    alt: `Preview`
                                }, a)
                            }), (0,
                            F.jsx)(Ee, {
                                children: h && (0,
                                F.jsxs)(J.div, {
                                    className: `absolute inset-0 bg-black flex flex-col items-center justify-center font-satoshi text-white z-20`,
                                    initial: {
                                        opacity: 1
                                    },
                                    exit: {
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .5
                                    },
                                    children: [(0,
                                    F.jsxs)(`svg`, {
                                        width: `40`,
                                        height: `40`,
                                        viewBox: `0 0 24 24`,
                                        fill: `currentColor`,
                                        className: `text-[#3DDC84] mb-4`,
                                        children: [(0,
                                        F.jsx)(`path`, {
                                            d: `M12 2C8.7 2 6 4.7 6 8H18C18 5.7 15.3 2 12 2Z`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `6`,
                                            y: `9.5`,
                                            width: `12`,
                                            height: `10`,
                                            rx: `1.5`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `2.5`,
                                            y: `9.5`,
                                            width: `2.5`,
                                            height: `7.5`,
                                            rx: `1.25`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `19`,
                                            y: `9.5`,
                                            width: `2.5`,
                                            height: `7.5`,
                                            rx: `1.25`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `8.5`,
                                            y: `19.5`,
                                            width: `2.5`,
                                            height: `3.5`,
                                            rx: `1.25`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `13`,
                                            y: `19.5`,
                                            width: `2.5`,
                                            height: `3.5`,
                                            rx: `1.25`
                                        }), (0,
                                        F.jsx)(`line`, {
                                            x1: `7.5`,
                                            y1: `0.5`,
                                            x2: `9.5`,
                                            y2: `2.5`,
                                            stroke: `currentColor`,
                                            strokeWidth: `1.5`,
                                            strokeLinecap: `round`
                                        }), (0,
                                        F.jsx)(`line`, {
                                            x1: `16.5`,
                                            y1: `0.5`,
                                            x2: `14.5`,
                                            y2: `2.5`,
                                            stroke: `currentColor`,
                                            strokeWidth: `1.5`,
                                            strokeLinecap: `round`
                                        }), (0,
                                        F.jsx)(`circle`, {
                                            cx: `10`,
                                            cy: `5.5`,
                                            r: `0.75`,
                                            fill: `#0d0d0d`
                                        }), (0,
                                        F.jsx)(`circle`, {
                                            cx: `14`,
                                            cy: `5.5`,
                                            r: `0.75`,
                                            fill: `#0d0d0d`
                                        })]
                                    }), (0,
                                    F.jsxs)(`div`, {
                                        className: `flex flex-col gap-1 items-start w-48`,
                                        children: [(0,
                                        F.jsxs)(`div`, {
                                            className: `flex justify-between w-full text-[0.6rem] font-bold tracking-wider`,
                                            children: [(0,
                                            F.jsx)(`span`, {
                                                children: `SYSTEM_BOOTING`
                                            }), (0,
                                            F.jsxs)(`span`, {
                                                children: [_, `%`]
                                            })]
                                        }), (0,
                                        F.jsx)(`div`, {
                                            className: `w-full h-1 bg-white/10 rounded-full overflow-hidden`,
                                            children: (0,
                                            F.jsx)(`div`, {
                                                className: `h-full bg-white`,
                                                style: {
                                                    width: `${_}%`
                                                }
                                            })
                                        }), (0,
                                        F.jsx)(`span`, {
                                            className: `text-[0.5rem] text-white/30 truncate w-full`,
                                            children: `made by VineetSahoo`
                                        })]
                                    })]
                                })
                            })]
                        })]
                    }) : (0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col items-center justify-center h-full w-full max-w-[660px]`,
                        children: [(0,
                        F.jsxs)(`div`, {
                            className: `relative border-[8px] border-[#1a1a1a] bg-[#0d0d0d] rounded-t-lg w-[90vw] max-w-[360px] h-[56vw] max-h-[225px] lg:max-w-none lg:max-h-none lg:w-[600px] lg:h-[380px] overflow-hidden shadow-2xl`,
                            onMouseEnter: () => l(!0),
                            onMouseLeave: () => l(!1),
                            children: [(0,
                            F.jsx)(Ee, {
                                mode: `popLayout`,
                                initial: !1,
                                custom: o,
                                children: (0,
                                F.jsx)(J.img, {
                                    src: n.images[y],
                                    custom: o,
                                    variants: wh,
                                    initial: `enter`,
                                    animate: `center`,
                                    exit: `exit`,
                                    transition: {
                                        type: `spring`,
                                        stiffness: 300,
                                        damping: 30
                                    },
                                    drag: `x`,
                                    dragConstraints: {
                                        left: 0,
                                        right: 0
                                    },
                                    onDragEnd: (e, t) => {
                                        t.offset.x < -50 ? b(1) : t.offset.x > 50 && b(-1)
                                    }
                                    ,
                                    onClick: () => {
                                        d(y),
                                        m([y, 0])
                                    }
                                    ,
                                    className: `absolute w-full h-full object-contain cursor-pointer cursor-target scale-95`,
                                    alt: `Preview`
                                }, a)
                            }), (0,
                            F.jsx)(Ee, {
                                children: h && (0,
                                F.jsxs)(J.div, {
                                    className: `absolute inset-0 bg-black flex flex-col items-center justify-center font-satoshi text-white z-20`,
                                    initial: {
                                        opacity: 1
                                    },
                                    exit: {
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .5
                                    },
                                    children: [(0,
                                    F.jsxs)(`svg`, {
                                        width: `40`,
                                        height: `40`,
                                        viewBox: `0 0 24 24`,
                                        fill: `currentColor`,
                                        className: `text-[#0078D7] mb-4`,
                                        children: [(0,
                                        F.jsx)(`rect`, {
                                            x: `2`,
                                            y: `2`,
                                            width: `9.5`,
                                            height: `9.5`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `12.5`,
                                            y: `2`,
                                            width: `9.5`,
                                            height: `9.5`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `2`,
                                            y: `12.5`,
                                            width: `9.5`,
                                            height: `9.5`
                                        }), (0,
                                        F.jsx)(`rect`, {
                                            x: `12.5`,
                                            y: `12.5`,
                                            width: `9.5`,
                                            height: `9.5`
                                        })]
                                    }), (0,
                                    F.jsxs)(`div`, {
                                        className: `flex flex-col gap-1 items-start w-48`,
                                        children: [(0,
                                        F.jsxs)(`div`, {
                                            className: `flex justify-between w-full text-[0.6rem] font-bold tracking-wider`,
                                            children: [(0,
                                            F.jsx)(`span`, {
                                                children: `SYSTEM_BOOTING`
                                            }), (0,
                                            F.jsxs)(`span`, {
                                                children: [_, `%`]
                                            })]
                                        }), (0,
                                        F.jsx)(`div`, {
                                            className: `w-full h-1 bg-white/10 rounded-full overflow-hidden`,
                                            children: (0,
                                            F.jsx)(`div`, {
                                                className: `h-full bg-white`,
                                                style: {
                                                    width: `${_}%`
                                                }
                                            })
                                        }), (0,
                                        F.jsx)(`span`, {
                                            className: `text-[0.5rem] text-white/30 truncate w-full`,
                                            children: `made by VineetSahoo`
                                        })]
                                    })]
                                })
                            })]
                        }), (0,
                        F.jsx)(`div`, {
                            className: `relative h-[14px] w-[98vw] max-w-[390px] lg:max-w-none lg:w-[660px] bg-[#333] rounded-b-lg border-t border-white/10 shadow-xl`,
                            children: (0,
                            F.jsx)(`div`, {
                                className: `absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-1.5 bg-[#1a1a1a] rounded-b-md`
                            })
                        })]
                    }) : (0,
                    F.jsxs)(`div`, {
                        className: `w-full h-full min-h-[350px] lg:max-h-[600px] bg-[#0d0d0d] border border-white/5 rounded-2xl overflow-hidden flex flex-col p-6`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `flex-1 flex items-center justify-center relative overflow-hidden max-h-[500px]`,
                            children: (0,
                            F.jsxs)(`svg`, {
                                width: `100%`,
                                height: `100%`,
                                viewBox: `0 0 400 200`,
                                className: `opacity-70`,
                                children: [(0,
                                F.jsx)(`defs`, {
                                    children: (0,
                                    F.jsxs)(`radialGradient`, {
                                        id: `waveformGlow`,
                                        cx: `50%`,
                                        cy: `50%`,
                                        r: `30%`,
                                        children: [(0,
                                        F.jsx)(`stop`, {
                                            offset: `0%`,
                                            stopColor: `#EF4444`,
                                            stopOpacity: `0.4`
                                        }), (0,
                                        F.jsx)(`stop`, {
                                            offset: `100%`,
                                            stopColor: `#EF4444`,
                                            stopOpacity: `0`
                                        })]
                                    })
                                }), (0,
                                F.jsx)(`circle`, {
                                    cx: `200`,
                                    cy: `100`,
                                    r: `100`,
                                    fill: `url(#waveformGlow)`
                                }), (0,
                                F.jsx)(`line`, {
                                    x1: `0`,
                                    y1: `100`,
                                    x2: `400`,
                                    y2: `100`,
                                    stroke: `rgba(255,255,255,0.1)`,
                                    strokeWidth: `1`
                                }), (0,
                                F.jsx)(`path`, {
                                    d: `M 10 100 Q 30 50 50 100 T 90 100 T 130 100 T 170 100 T 210 100 T 250 100 T 290 100 T 330 100 T 370 100`,
                                    stroke: `rgba(255,255,255,0.3)`,
                                    strokeWidth: `1`,
                                    fill: `none`
                                }), (0,
                                F.jsx)(`path`, {
                                    d: `M 10 100 Q 20 150 40 100 T 80 100 T 120 100 T 160 100 T 200 100 T 240 100 T 280 100 T 320 100 T 360 100`,
                                    stroke: `rgba(255,255,255,0.2)`,
                                    strokeWidth: `1`,
                                    fill: `none`
                                }), (0,
                                F.jsx)(`path`, {
                                    d: `M 50 100 L 60 80 L 70 120 L 80 70 L 90 130 L 100 60 L 110 140 L 120 50 L 130 150 L 140 70 L 150 130 L 160 60 L 170 140 L 180 40 L 190 160 L 200 30 L 210 170 L 220 50 L 230 150 L 240 60 L 250 140 L 260 70 L 270 130 L 280 80 L 290 120 L 300 90 L 310 110 L 320 100`,
                                    stroke: `white`,
                                    strokeWidth: `1.5`,
                                    fill: `none`,
                                    opacity: `0.8`
                                }), (0,
                                F.jsx)(`path`, {
                                    d: `M 50 100 L 60 120 L 70 80 L 80 130 L 90 70 L 100 140 L 110 60 L 120 150 L 130 50 L 140 130 L 150 70 L 160 140 L 170 60 L 180 160 L 190 40 L 200 170 L 210 30 L 220 150 L 230 50 L 240 140 L 250 60 L 260 130 L 270 70 L 280 120 L 290 80 L 300 110 L 310 90 L 320 100`,
                                    stroke: `white`,
                                    strokeWidth: `1`,
                                    fill: `none`,
                                    opacity: `0.5`
                                })]
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `mt-auto pt-4 border-t border-white/5 flex flex-col gap-0.5`,
                            children: [(0,
                            F.jsxs)(`div`, {
                                className: `flex items-center gap-2`,
                                children: [(0,
                                F.jsx)(`div`, {
                                    className: `w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse`
                                }), (0,
                                F.jsx)(`span`, {
                                    className: `text-sm font-bold font-satoshi text-white`,
                                    children: `LIVE_UPLINK`
                                })]
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-[0.6rem] font-satoshi font-medium text-white/30 uppercase tracking-wider`,
                                children: `Real-Time Voice Detection`
                            })]
                        })]
                    })
                })]
            }), u !== null && (0,
            F.jsxs)(`div`, {
                className: `fixed inset-0 z-[300] bg-black/95 flex items-center justify-center`,
                onClick: () => d(null),
                children: [n.images.length > 1 && (0,
                F.jsxs)(F.Fragment, {
                    children: [(0,
                    F.jsx)(`button`, {
                        className: `absolute left-8 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 p-4 rounded-full text-white border border-white/10 hover:border-white/30 transition-all cursor-target z-[310]`,
                        onClick: e => {
                            e.stopPropagation(),
                            m([f - 1, -1])
                        }
                        ,
                        children: (0,
                        F.jsx)(E, {
                            size: 28
                        })
                    }), (0,
                    F.jsx)(`button`, {
                        className: `absolute right-8 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 p-4 rounded-full text-white border border-white/10 hover:border-white/30 transition-all cursor-target z-[310]`,
                        onClick: e => {
                            e.stopPropagation(),
                            m([f + 1, 1])
                        }
                        ,
                        children: (0,
                        F.jsx)(D, {
                            size: 28
                        })
                    })]
                }), (0,
                F.jsx)(`div`, {
                    className: `relative w-full h-full flex items-center justify-center p-4`,
                    children: (0,
                    F.jsxs)(`div`, {
                        className: `relative max-w-[75vw] max-h-[85vh] flex items-center justify-center overflow-hidden`,
                        onClick: e => e.stopPropagation(),
                        children: [(0,
                        F.jsx)(Ee, {
                            mode: `popLayout`,
                            initial: !1,
                            custom: p,
                            children: (0,
                            F.jsx)(J.img, {
                                src: n.images[(f % n.images.length + n.images.length) % n.images.length],
                                custom: p,
                                variants: Th,
                                initial: `enter`,
                                animate: `center`,
                                exit: `exit`,
                                transition: {
                                    type: `spring`,
                                    stiffness: 300,
                                    damping: 30
                                },
                                drag: `x`,
                                dragConstraints: {
                                    left: 0,
                                    right: 0
                                },
                                onDragEnd: (e, t) => {
                                    t.offset.x < -50 ? m([f + 1, 1]) : t.offset.x > 50 && m([f - 1, -1])
                                }
                                ,
                                className: `max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10 cursor-grab active:cursor-grabbing`,
                                alt: `Fullscreen Preview`
                            }, f)
                        }), n.images.length > 1 && (0,
                        F.jsxs)(`div`, {
                            className: `absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 px-4 py-1.5 rounded-full text-xs font-satoshi font-medium text-white/70 border border-white/10 z-[310]`,
                            children: [(f % n.images.length + n.images.length) % n.images.length + 1, ` / `, n.images.length]
                        })]
                    })
                }), (0,
                F.jsx)(`button`, {
                    className: `absolute top-8 right-8 bg-black/60 hover:bg-black/80 p-3 rounded-full text-white border border-white/10 hover:border-white/30 transition-all cursor-target z-[310]`,
                    onClick: e => {
                        e.stopPropagation(),
                        d(null)
                    }
                    ,
                    children: (0,
                    F.jsx)(`span`, {
                        className: `text-sm font-bold px-1`,
                        children: `✕`
                    })
                })]
            })]
        }, e) : (0,
        F.jsxs)(J.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                scale: .95
            },
            className: `flex flex-col gap-4 pb-8 pt-0 bento-section font-inter`,
            children: [(0,
            F.jsxs)(`div`, {
                className: `flex flex-col gap-4 pt-0 relative`,
                children: [(0,
                F.jsx)(`div`, {
                    className: `flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4`,
                    children: (0,
                    F.jsx)(`div`, {
                        className: `flex flex-col gap-1 max-w-none`,
                        children: (0,
                        F.jsx)(`h2`, {
                            className: `text-2xl lg:text-3xl font-bold font-satoshi text-white leading-tight relative group mt-1 tracking-tight`,
                            children: (0,
                            F.jsx)(xh, {
                                text: `Engineering systems that automate, optimize, and scale everyday workflows.`,
                                typingSpeed: 40,
                                initialDelay: 500,
                                loop: !1,
                                cursorCharacter: (0,
                                F.jsx)(`span`, {
                                    className: `inline-block w-1 h-[0.9em] bg-red-500 ml-1 align-baseline`
                                }),
                                className: `relative z-10 block transition-all duration-700 group-hover:text-red-500`
                            })
                        })
                    })
                }), (0,
                F.jsxs)(`div`, {
                    className: `w-full h-px bg-white/5 relative mt-2`,
                    children: [(0,
                    F.jsx)(`div`, {
                        className: `absolute -top-1 -right-1 w-2 h-2 border border-white/10`
                    }), (0,
                    F.jsx)(`div`, {
                        className: `absolute -bottom-1 -left-1 w-2 h-2 border border-white/10`
                    })]
                })]
            }), (0,
            F.jsx)(`div`, {
                ref: r,
                className: `grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 pt-4 relative`,
                children: Sh.map( (e, n) => (0,
                F.jsxs)(bh, {
                    particleCount: 0,
                    glowColor: `239, 68, 68`,
                    enableTilt: !1,
                    enableMagnetism: !1,
                    clickEffect: !1,
                    className: `flex flex-col gap-3 group cursor-pointer relative p-5 bg-[#0d0d0d] border border-white/5 transition-all duration-500 rounded-xl hover:border-white/10`,
                    onClick: () => {
                        t(e.id)
                    }
                    ,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `absolute top-5 right-5 flex items-center gap-2`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `w-1.5 h-1.5 rounded-full animate-pulse ${e.status === `STABLE` ? `bg-green-500` : `bg-red-500`}`
                        }), (0,
                        F.jsxs)(`span`, {
                            className: `text-[0.6rem] font-satoshi font-medium text-white/30 tracking-wider`,
                            children: [`[`, e.status, `]`]
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col lg:flex-row items-center gap-6 group-hover:translate-y-[-2px] transition-transform duration-500`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `relative shrink-0`,
                            children: (0,
                            F.jsx)(fu, {
                                color: `#EF4444`,
                                size: .9,
                                items: x(e)
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col items-center lg:items-start text-center lg:text-left`,
                            children: [(0,
                            F.jsxs)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-red-500 tracking-wider uppercase mb-0.5`,
                                children: [`PRJ_MOD_0`, e.id.slice(-1)]
                            }), (0,
                            F.jsx)(`h3`, {
                                className: `text-xl font-bold font-satoshi text-white group-hover:text-red-500 transition-colors tracking-tight`,
                                children: e.name
                            }), (0,
                            F.jsx)(`div`, {
                                className: `flex flex-wrap gap-1.5 mt-2 justify-center lg:justify-start`,
                                children: e.stack.slice(0, 3).map(e => (0,
                                F.jsx)(`span`, {
                                    className: `text-[0.6rem] font-satoshi font-medium text-white/40 border border-white/10 px-1.5 py-0.5 rounded uppercase tracking-wider`,
                                    children: e
                                }, e))
                            })]
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `hidden lg:flex flex-col gap-2 mt-2 pt-4 border-t border-white/5 opacity-60 group-hover:opacity-100 transition-opacity`,
                        children: (0,
                        F.jsx)(`p`, {
                            className: `text-xs text-white/60 font-inter leading-relaxed line-clamp-2`,
                            children: e.architecture
                        })
                    })]
                }, e.id))
            })]
        }, `grid`)
    })
}
  , Dh = {
    Kotlin: `kotlin/kotlin-original`,
    Java: `java/java-original`,
    TypeScript: `typescript/typescript-original`,
    JavaScript: `javascript/javascript-original`,
    Python: `python/python-original`,
    HTML: `html5/html5-original`,
    CSS: `css3/css3-original`,
    "C++": `cplusplus/cplusplus-original`,
    C: `c/c-original`,
    "C#": `csharp/csharp-original`,
    Go: `go/go-original`,
    Ruby: `ruby/ruby-original`,
    PHP: `php/php-original`,
    Swift: `swift/swift-original`,
    Dart: `dart/dart-original`,
    Rust: `rust/rust-original`,
    "Jupyter Notebook": `jupyter/jupyter-original`,
    Shell: `bash/bash-original`
}
  , Oh = () => {
    let[e,t] = (0,
    S.useState)({
        projects: `3+`,
        technologies: `5+`,
        since: `2025`,
        commits: `0`,
        calendar: Array(154).fill(0).map( () => Math.floor(Math.random() * 5)),
        languagesList: [`Kotlin`, `Java`, `TypeScript`, `JavaScript`, `Python`, `HTML`, `CSS`]
    });
    return (0,
    S.useEffect)( () => {
        fetch(`/api/github`).then(e => {
            if (!e.ok)
                throw Error(`API not available`);
            return e.json()
        }
        ).then(e => {
            !e.error && !e.errors && t(t => ({
                projects: e.projects.toString(),
                technologies: e.technologies.toString(),
                since: e.since.toString(),
                commits: e.commits ? e.commits.toString() : `0`,
                calendar: e.calendar && e.calendar.length > 0 ? e.calendar : t.calendar,
                languagesList: e.languagesList && e.languagesList.length > 0 ? e.languagesList : t.languagesList
            }))
        }
        ).catch( () => {}
        )
    }
    , []),
    (0,
    F.jsx)(`div`, {
        className: `w-full h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative overflow-hidden font-inter`,
        style: {
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
            backgroundSize: `24px 24px`
        },
        children: (0,
        F.jsxs)(`div`, {
            className: `flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0 relative z-10`,
            children: [(0,
            F.jsxs)(`div`, {
                className: `lg:col-span-8 flex flex-col gap-10 py-2 overflow-y-auto pr-2`,
                children: [(0,
                F.jsxs)(`div`, {
                    className: `flex gap-6 group`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col items-center mt-1 shrink-0`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `w-5 h-5 rounded-sm border border-red-500 bg-[#0d0d0d] flex items-center justify-center`,
                            children: (0,
                            F.jsx)(`div`, {
                                className: `w-2 h-2 bg-red-500 rounded-sm`
                            })
                        }), (0,
                        F.jsx)(`div`, {
                            className: `w-[1px] h-full bg-white/10 my-2`
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex-1 pb-10`,
                        children: [(0,
                        F.jsx)(`span`, {
                            className: `text-sm font-satoshi text-red-500 font-bold tracking-wider`,
                            children: `2025 — PRESENT`
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex items-center gap-4 mt-1 mb-3`,
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-3xl font-bold font-satoshi text-white tracking-tight`,
                                children: `Computer Science Student`
                            }), (0,
                            F.jsxs)(`div`, {
                                className: `flex gap-1.5`,
                                children: [(0,
                                F.jsx)(`span`, {
                                    className: `text-[0.75rem] font-satoshi font-medium border border-white/10 px-2 py-0.5 rounded text-white/50 uppercase tracking-wider`,
                                    children: `CSE`
                                }), (0,
                                F.jsx)(`span`, {
                                    className: `text-[0.75rem] font-satoshi font-medium border border-white/10 px-2 py-0.5 rounded text-white/50 uppercase tracking-wider`,
                                    children: `Learning`
                                })]
                            })]
                        }), (0,
                        F.jsx)(`span`, {
                            className: `text-sm font-satoshi text-red-500/80 font-bold block mb-2 tracking-wider`,
                            children: `# ACADEMIC JOURNEY`
                        }), (0,
                        F.jsxs)(`ul`, {
                            className: `text-base text-white/60 space-y-3 list-disc list-inside font-inter`,
                            children: [(0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `3rd-year`
                                }), ` Computer Science student at `, (0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Veer Surendra Sai University of Technology`
                                }), ` (VSSUT).`]
                            }), (0,
                            F.jsx)(`li`, {
                                children: `Focusing on mastering core CS fundamentals while building practical software solutions.`
                            })]
                        })]
                    })]
                }), (0,
                F.jsxs)(`div`, {
                    className: `flex gap-6 group`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col items-center mt-1 shrink-0`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `w-5 h-5 rounded-sm border border-white/20 bg-[#0d0d0d] flex items-center justify-center`,
                            children: (0,
                            F.jsx)(`div`, {
                                className: `w-2 h-2 bg-white/20 rounded-sm`
                            })
                        }), (0,
                        F.jsx)(`div`, {
                            className: `w-[1px] h-full bg-white/10 my-2 opacity-0`
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex-1`,
                        children: [(0,
                        F.jsx)(`span`, {
                            className: `text-sm font-satoshi text-white/40 font-bold tracking-wider`,
                            children: `2025 — PRESENT`
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex items-center gap-4 mt-1 mb-3`,
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-3xl font-bold font-satoshi text-white/80 tracking-tight`,
                                children: `Exploring Development`
                            }), (0,
                            F.jsxs)(`div`, {
                                className: `flex gap-1.5`,
                                children: [(0,
                                F.jsx)(`span`, {
                                    className: `text-[0.75rem] font-satoshi font-medium border border-white/10 px-2 py-0.5 rounded text-white/50 uppercase tracking-wider`,
                                    children: `AI`
                                }), (0,
                                F.jsx)(`span`, {
                                    className: `text-[0.75rem] font-satoshi font-medium border border-white/10 px-2 py-0.5 rounded text-white/50 uppercase tracking-wider`,
                                    children: `Android`
                                })]
                            })]
                        }), (0,
                        F.jsx)(`span`, {
                            className: `text-sm font-satoshi text-red-500/80 font-bold block mb-2 tracking-wider`,
                            children: `# HOBBY PROJECTS`
                        }), (0,
                        F.jsxs)(`ul`, {
                            className: `text-base text-white/60 space-y-3 list-disc list-inside font-inter`,
                            children: [(0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Browser Extensions & Web Animations:`
                                }), ` Explored building privacy-focused dashboards with WebGL rendering.`]
                            }), (0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Edge AI & Audio Processing:`
                                }), ` Implemented low-latency voice activity detection on Android.`]
                            }), (0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Automation & CLI Tools:`
                                }), ` Developed tools to automate Git operations and commit generation using AI.`]
                            }), (0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Real-time Systems & Security:`
                                }), ` Built live location and audio streaming architectures for personal safety.`]
                            }), (0,
                            F.jsxs)(`li`, {
                                children: [(0,
                                F.jsx)(`strong`, {
                                    className: `text-white font-medium`,
                                    children: `Location-Based Services:`
                                }), ` Explored geofencing APIs to automate system settings based on location.`]
                            })]
                        })]
                    })]
                })]
            }), (0,
            F.jsx)(`div`, {
                className: `lg:col-span-4 flex flex-col py-2`,
                children: (0,
                F.jsxs)(`div`, {
                    className: `p-6 bg-[#0d0d0d] border border-white/5 rounded-xl flex flex-col gap-6 h-full`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex justify-between items-center`,
                        children: [(0,
                        F.jsxs)(`div`, {
                            className: `flex items-center gap-3`,
                            children: [(0,
                            F.jsx)(M, {
                                size: 20,
                                className: `text-red-500`
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-sm font-bold font-satoshi text-white`,
                                children: `Student Impact`
                            })]
                        }), (0,
                        F.jsx)(`div`, {
                            className: `w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]`
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `grid grid-cols-2 gap-y-6 gap-x-4`,
                        children: [(0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col gap-0.5`,
                            children: [(0,
                            F.jsx)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-white/30 uppercase tracking-wider`,
                                children: `Projects`
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-4xl font-bold font-satoshi text-white tracking-tight`,
                                children: e.projects
                            })]
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col gap-0.5`,
                            children: [(0,
                            F.jsx)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-white/30 uppercase tracking-wider`,
                                children: `Technologies`
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-4xl font-bold font-satoshi text-white tracking-tight`,
                                children: e.technologies
                            })]
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col gap-0.5`,
                            children: [(0,
                            F.jsx)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-white/30 uppercase tracking-wider`,
                                children: `Since`
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-4xl font-bold font-satoshi text-white tracking-tight`,
                                children: e.since
                            })]
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `flex flex-col gap-0.5`,
                            children: [(0,
                            F.jsx)(`span`, {
                                className: `text-[0.65rem] font-satoshi font-medium text-white/30 uppercase tracking-wider`,
                                children: `Commits`
                            }), (0,
                            F.jsx)(`span`, {
                                className: `text-4xl font-bold font-satoshi text-white tracking-tight`,
                                children: e.commits
                            })]
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `mt-auto pt-6 border-t border-white/5`,
                        children: [(0,
                        F.jsx)(`span`, {
                            className: `text-[0.6rem] font-satoshi font-medium text-white/30 uppercase block mb-3 tracking-wider`,
                            children: `Tech Space`
                        }), (0,
                        F.jsx)(`div`, {
                            className: `flex flex-wrap gap-2.5`,
                            children: e.languagesList.map( (e, t) => {
                                let n = Dh[e];
                                return (0,
                                F.jsx)(J.div, {
                                    className: `flex items-center justify-center p-2 rounded-full bg-[#0d0d0d] border border-white/10 shadow-lg cursor-pointer`,
                                    initial: {
                                        opacity: 0,
                                        scale: .8
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    whileHover: {
                                        y: -5,
                                        scale: 1.1,
                                        borderColor: `rgba(239, 68, 68, 0.3)`
                                    },
                                    transition: {
                                        type: `spring`,
                                        stiffness: 400,
                                        damping: 15,
                                        delay: t * .03
                                    },
                                    title: e,
                                    children: n ? (0,
                                    F.jsx)(`img`, {
                                        src: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}.svg`,
                                        alt: e,
                                        className: `w-5 h-5 opacity-80`
                                    }) : (0,
                                    F.jsx)(`div`, {
                                        className: `w-5 h-5 flex items-center justify-center`,
                                        children: (0,
                                        F.jsx)(`span`, {
                                            className: `text-[0.6rem] font-satoshi font-bold text-white/70`,
                                            children: e.substring(0, 2).toUpperCase()
                                        })
                                    })
                                }, e)
                            }
                            )
                        })]
                    })]
                })
            })]
        })
    })
}
;
function kh(e) {
    (0,
    S.useEffect)( () => {
        let t, n = () => {
            e(),
            t = requestAnimationFrame(n)
        }
        ;
        return t = requestAnimationFrame(n),
        () => cancelAnimationFrame(t)
    }
    , [e])
}
function Ah(e) {
    let t = (0,
    S.useRef)({
        x: 0,
        y: 0
    });
    return (0,
    S.useEffect)( () => {
        let n = (n, r) => {
            if (e?.current) {
                let i = e.current.getBoundingClientRect();
                t.current = {
                    x: n - i.left,
                    y: r - i.top
                }
            } else
                t.current = {
                    x: n,
                    y: r
                }
        }
          , r = e => n(e.clientX, e.clientY)
          , i = e => {
            let t = e.touches[0];
            n(t.clientX, t.clientY)
        }
        ;
        return window.addEventListener(`mousemove`, r),
        window.addEventListener(`touchmove`, i),
        () => {
            window.removeEventListener(`mousemove`, r),
            window.removeEventListener(`touchmove`, i)
        }
    }
    , [e]),
    t
}
var jh = (0,
S.forwardRef)( (e, t) => {
    let {label: n, fromFontVariationSettings: r, toFontVariationSettings: i, containerRef: a, radius: o=50, falloff: s=`linear`, className: c=``, onClick: l, style: u, ...d} = e
      , f = (0,
    S.useRef)([])
      , p = (0,
    S.useRef)([])
      , m = Ah(a)
      , h = (0,
    S.useRef)({
        x: 0,
        y: 0
    })
      , g = (0,
    S.useMemo)( () => {
        let e = e => new Map(e.split(`,`).map(e => e.trim()).map(e => {
            let[t,n] = e.split(` `);
            return [t.replace(/['"]/g, ``), parseFloat(n)]
        }
        ))
          , t = e(r)
          , n = e(i);
        return Array.from(t.entries()).map( ([e,t]) => ({
            axis: e,
            fromValue: t,
            toValue: n.get(e) ?? t
        }))
    }
    , [r, i])
      , _ = (e, t, n, r) => Math.sqrt((n - e) ** 2 + (r - t) ** 2)
      , v = e => {
        let t = Math.min(Math.max(1 - e / o, 0), 1);
        switch (s) {
        case `exponential`:
            return t ** 2;
        case `gaussian`:
            return Math.exp(-((e / (o / 2)) ** 2) / 2);
        default:
            return t
        }
    }
    ;
    kh( () => {
        if (!a?.current)
            return;
        let e = a.current.getBoundingClientRect()
          , {x: t, y: n} = m.current;
        h.current.x === t && h.current.y === n || (h.current = {
            x: t,
            y: n
        },
        f.current.forEach( (t, n) => {
            if (!t)
                return;
            let i = t.getBoundingClientRect()
              , a = i.left + i.width / 2 - e.left
              , s = i.top + i.height / 2 - e.top
              , c = _(m.current.x, m.current.y, a, s);
            if (c >= o) {
                t.style.fontVariationSettings = r;
                return
            }
            let l = v(c)
              , u = g.map( ({axis: e, fromValue: t, toValue: n}) => `'${e}' ${t + (n - t) * l}`).join(`, `);
            p.current[n] = u,
            t.style.fontVariationSettings = u
        }
        ))
    }
    );
    let y = n.split(` `)
      , b = 0;
    return (0,
    F.jsxs)(`span`, {
        ref: t,
        className: `${c} variable-proximity`,
        onClick: l,
        style: {
            display: `inline`,
            ...u
        },
        ...d,
        children: [y.map( (e, t) => (0,
        F.jsxs)(`span`, {
            style: {
                display: `inline-block`,
                whiteSpace: `nowrap`
            },
            children: [e.split(``).map(e => {
                let t = b++;
                return (0,
                F.jsx)(J.span, {
                    ref: e => {
                        f.current[t] = e
                    }
                    ,
                    style: {
                        display: `inline-block`,
                        fontVariationSettings: p.current[t]
                    },
                    "aria-hidden": `true`,
                    children: e
                }, t)
            }
            ), t < y.length - 1 && (0,
            F.jsx)(`span`, {
                style: {
                    display: `inline-block`
                },
                children: `\xA0`
            })]
        }, t)), (0,
        F.jsx)(`span`, {
            className: `sr-only`,
            children: n
        })]
    })
}
);
jh.displayName = `VariableProximity`;
var Mh = () => {
    let[e,t] = (0,
    S.useState)(!1)
      , n = (0,
    S.useRef)(null)
      , [r,i] = (0,
    S.useState)({
        name: ``,
        email: ``,
        subject: ``,
        message: ``,
        honeypot: ``
    })
      , [a,o] = (0,
    S.useState)(!1)
      , [s,c] = (0,
    S.useState)(!1)
      , [l,u] = (0,
    S.useState)(``)
      , d = `Let's build`
      , f = `something`
      , p = `extraordinary.`
      , [m,h] = (0,
    S.useState)(``)
      , [g,_] = (0,
    S.useState)(``)
      , [v,y] = (0,
    S.useState)(``);
    return (0,
    S.useEffect)( () => {
        let e = ``
          , t = 0
          , n = () => {
            t < 11 ? (e += d[t],
            h(e + `|`),
            t++,
            setTimeout(n, 50)) : (h(d),
            e = ``,
            t = 0,
            setTimeout(r, 50))
        }
          , r = () => {
            t < 9 ? (e += f[t],
            _(e + `|`),
            t++,
            setTimeout(r, 50)) : (_(f),
            e = ``,
            t = 0,
            setTimeout(i, 50))
        }
          , i = () => {
            t < 14 ? (e += p[t],
            y(e + `|`),
            t++,
            setTimeout(i, 50)) : y(p)
        }
        ;
        n()
    }
    , []),
    (0,
    F.jsxs)(`div`, {
        className: `w-full h-full flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 relative overflow-hidden font-inter`,
        style: {
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
            backgroundSize: `24px 24px`
        },
        children: [(0,
        F.jsxs)(`div`, {
            className: `flex-1 grid grid-cols-1 lg:grid-cols-12 gap-9 min-h-0 relative z-10 pt-6 lg:pt-10`,
            children: [(0,
            F.jsx)(`div`, {
                className: `lg:col-span-7 flex flex-col justify-between py-0`,
                children: (0,
                F.jsxs)(`div`, {
                    className: `relative`,
                    children: [(0,
                    F.jsxs)(`h2`, {
                        ref: n,
                        className: `text-[11vw] sm:text-7xl lg:text-[7rem] font-extrabold font-satoshi tracking-tight leading-none mb-3 text-white mt-1 break-words`,
                        children: [(0,
                        F.jsx)(jh, {
                            label: m,
                            containerRef: n,
                            radius: 110,
                            falloff: `linear`,
                            fromFontVariationSettings: `'wght' 400, 'opsz' 9`,
                            toFontVariationSettings: `'wght' 1000, 'opsz' 40`
                        }), (0,
                        F.jsx)(`br`, {}), (0,
                        F.jsx)(jh, {
                            label: g,
                            containerRef: n,
                            radius: 110,
                            falloff: `linear`,
                            fromFontVariationSettings: `'wght' 400, 'opsz' 9`,
                            toFontVariationSettings: `'wght' 1000, 'opsz' 40`
                        }), (0,
                        F.jsx)(`br`, {}), (0,
                        F.jsx)(`span`, {
                            className: `text-red-500`,
                            children: (0,
                            F.jsx)(jh, {
                                label: v,
                                containerRef: n,
                                radius: 110,
                                falloff: `linear`,
                                fromFontVariationSettings: `'wght' 400, 'opsz' 9`,
                                toFontVariationSettings: `'wght' 1000, 'opsz' 40`
                            })
                        })]
                    }), (0,
                    F.jsx)(`p`, {
                        className: `text-base text-white/60 max-w-xl font-inter leading-relaxed mb-[28px]`,
                        children: `I'm always open to collaborations, exciting projects, and impactful ideas.`
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex flex-row items-center gap-4 mt-2 flex-wrap`,
                        children: [(0,
                        F.jsxs)(`span`, {
                            className: `text-sm font-satoshi font-medium text-red-500 tracking-wider uppercase flex items-center gap-2`,
                            children: [(0,
                            F.jsx)(`div`, {
                                className: `w-1.5 h-1.5 bg-red-500 rounded-full`
                            }), `Get In Touch`]
                        }), (0,
                        F.jsxs)(`button`, {
                            onClick: () => t(!0),
                            className: `group relative inline-flex items-center justify-between gap-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-full py-2.5 px-5 w-auto hover:border-red-500/30 transition-all duration-300 cursor-target`,
                            children: [(0,
                            F.jsx)(`span`, {
                                className: `text-sm font-bold font-satoshi text-white`,
                                children: `Send a Message`
                            }), (0,
                            F.jsx)(`div`, {
                                className: `w-6 h-6 border border-white/10 rounded-full flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/5 transition-all`,
                                children: (0,
                                F.jsx)(D, {
                                    size: 12,
                                    className: `text-white/50 group-hover:text-red-500 transition-all`
                                })
                            })]
                        })]
                    })]
                })
            }), (0,
            F.jsxs)(`div`, {
                className: `lg:col-span-5 flex flex-col gap-6 py-0`,
                children: [(0,
                F.jsxs)(`div`, {
                    className: `text-sm font-satoshi font-bold text-white/50 tracking-wider mb-1 mt-1`,
                    children: [(0,
                    F.jsx)(`span`, {
                        children: `SOCIALS`
                    }), (0,
                    F.jsx)(`div`, {
                        className: `w-12 h-0.5 bg-red-500 mt-1`
                    })]
                }), (0,
                F.jsxs)(`a`, {
                    href: `mailto:vineetsahoo3@gmail.com`,
                    className: `p-6 bg-[#0d0d0d] border border-white/5 rounded-xl flex items-center justify-between hover:border-white/10 transition-all group cursor-pointer cursor-target`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex items-center gap-5`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `p-4 bg-red-500/10 text-red-500 rounded-lg`,
                            children: (0,
                            F.jsx)(te, {
                                size: 24
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-base font-bold font-satoshi text-white`,
                                children: `Email`
                            }), (0,
                            F.jsx)(`p`, {
                                className: `text-sm text-white/40 font-inter`,
                                children: `vineetsahoo3@gmail.com`
                            })]
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `w-8 h-8 border border-white/10 rounded-full flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/5 transition-all`,
                        children: (0,
                        F.jsx)(D, {
                            size: 14,
                            className: `text-white/50 group-hover:text-red-500 transition-all`
                        })
                    })]
                }), (0,
                F.jsxs)(`a`, {
                    href: `https://github.com/Vineetsahoo`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `p-6 bg-[#0d0d0d] border border-white/5 rounded-xl flex items-center justify-between hover:border-white/10 transition-all group cursor-pointer cursor-target`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex items-center gap-5`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `p-4 bg-red-500/10 text-red-500 rounded-lg`,
                            children: (0,
                            F.jsx)(M, {
                                size: 24
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-base font-bold font-satoshi text-white`,
                                children: `GitHub`
                            }), (0,
                            F.jsx)(`p`, {
                                className: `text-sm text-white/40 font-inter`,
                                children: `github.com/Vineetsahoo`
                            })]
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `w-8 h-8 border border-white/10 rounded-full flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/5 transition-all`,
                        children: (0,
                        F.jsx)(D, {
                            size: 14,
                            className: `text-white/50 group-hover:text-red-500 transition-all`
                        })
                    })]
                }), (0,
                F.jsxs)(`a`, {
                    href: `https://www.linkedin.com/in/vineet-sahoo-81b022311/`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `p-6 bg-[#0d0d0d] border border-white/5 rounded-xl flex items-center justify-between hover:border-white/10 transition-all group cursor-pointer cursor-target`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex items-center gap-5`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `p-4 bg-red-500/10 text-red-500 rounded-lg`,
                            children: (0,
                            F.jsx)(N, {
                                size: 24
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-base font-bold font-satoshi text-white`,
                                children: `LinkedIn`
                            }), (0,
                            F.jsx)(`p`, {
                                className: `text-sm text-white/40 font-inter`,
                                children: `linkedin.com/in/vineet-sahoo-81b022311`
                            })]
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `w-8 h-8 border border-white/10 rounded-full flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/5 transition-all`,
                        children: (0,
                        F.jsx)(D, {
                            size: 14,
                            className: `text-white/50 group-hover:text-red-500 transition-all`
                        })
                    })]
                }), (0,
                F.jsxs)(`a`, {
                    href: `https://www.instagram.com/sahoo_era/`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `p-6 bg-[#0d0d0d] border border-white/5 rounded-xl flex items-center justify-between hover:border-white/10 transition-all group cursor-pointer cursor-target`,
                    children: [(0,
                    F.jsxs)(`div`, {
                        className: `flex items-center gap-5`,
                        children: [(0,
                        F.jsx)(`div`, {
                            className: `p-4 bg-red-500/10 text-red-500 rounded-lg`,
                            children: (0,
                            F.jsx)(ee, {
                                size: 24
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            children: [(0,
                            F.jsx)(`h3`, {
                                className: `text-base font-bold font-satoshi text-white`,
                                children: `Instagram`
                            }), (0,
                            F.jsx)(`p`, {
                                className: `text-sm text-white/40 font-inter`,
                                children: `@sahoo_era`
                            })]
                        })]
                    }), (0,
                    F.jsx)(`div`, {
                        className: `w-8 h-8 border border-white/10 rounded-full flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/5 transition-all`,
                        children: (0,
                        F.jsx)(D, {
                            size: 14,
                            className: `text-white/50 group-hover:text-red-500 transition-all`
                        })
                    })]
                })]
            })]
        }), (0,
        F.jsx)(Ee, {
            children: e && (0,
            F.jsxs)(`div`, {
                className: `fixed inset-0 z-[200] flex items-center justify-center p-4`,
                children: [(0,
                F.jsx)(J.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: () => t(!1),
                    className: `absolute inset-0 bg-black/80 backdrop-blur-md`
                }), (0,
                F.jsxs)(J.div, {
                    initial: {
                        opacity: 0,
                        scale: .95,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        scale: .95,
                        y: 20
                    },
                    transition: {
                        type: `spring`,
                        stiffness: 300,
                        damping: 30
                    },
                    className: `relative w-full max-w-xl bg-[#0d0d0d] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(239,68,68,0.15)] flex flex-col gap-6`,
                    children: [(0,
                    F.jsx)(`button`, {
                        onClick: () => t(!1),
                        className: `absolute top-6 right-6 text-white/40 hover:text-white transition-colors`,
                        children: (0,
                        F.jsx)(oe, {
                            size: 20
                        })
                    }), (0,
                    F.jsxs)(`div`, {
                        children: [(0,
                        F.jsx)(`span`, {
                            className: `text-[0.65rem] font-satoshi font-medium text-red-500 uppercase tracking-wider`,
                            children: `CONTACT FORM`
                        }), (0,
                        F.jsx)(`h3`, {
                            className: `text-2xl font-bold font-satoshi text-white mt-1`,
                            children: `Send a Message`
                        }), (0,
                        F.jsx)(`p`, {
                            className: `text-xs text-white/40 font-inter mt-1`,
                            children: `Fill in the details below and I'll get back to you.`
                        })]
                    }), (0,
                    F.jsxs)(`div`, {
                        className: `flex flex-col gap-4`,
                        children: [(0,
                        F.jsxs)(`div`, {
                            className: `grid grid-cols-2 gap-4`,
                            children: [(0,
                            F.jsxs)(`div`, {
                                className: `relative`,
                                children: [(0,
                                F.jsx)(`div`, {
                                    className: `absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/20`,
                                    children: (0,
                                    F.jsx)(ae, {
                                        size: 16
                                    })
                                }), (0,
                                F.jsx)(`input`, {
                                    type: `text`,
                                    placeholder: `Your Name`,
                                    value: r.name,
                                    onChange: e => i({
                                        ...r,
                                        name: e.target.value
                                    }),
                                    className: `w-full bg-black border border-white/5 rounded-lg py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/20 focus:border-red-500/50 focus:outline-none transition-all font-inter`
                                })]
                            }), (0,
                            F.jsxs)(`div`, {
                                className: `relative`,
                                children: [(0,
                                F.jsx)(`div`, {
                                    className: `absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/20`,
                                    children: (0,
                                    F.jsx)(O, {
                                        size: 16
                                    })
                                }), (0,
                                F.jsx)(`input`, {
                                    type: `email`,
                                    placeholder: `Your Email`,
                                    value: r.email,
                                    onChange: e => i({
                                        ...r,
                                        email: e.target.value
                                    }),
                                    className: `w-full bg-black border border-white/5 rounded-lg py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/20 focus:border-red-500/50 focus:outline-none transition-all font-inter`
                                })]
                            })]
                        }), (0,
                        F.jsx)(`div`, {
                            className: `hidden`,
                            "aria-hidden": `true`,
                            children: (0,
                            F.jsx)(`input`, {
                                type: `text`,
                                name: `honeypot`,
                                value: r.honeypot,
                                onChange: e => i({
                                    ...r,
                                    honeypot: e.target.value
                                }),
                                tabIndex: -1,
                                autoComplete: `off`
                            })
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `relative`,
                            children: [(0,
                            F.jsx)(`div`, {
                                className: `absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/20`,
                                children: (0,
                                F.jsx)(T, {
                                    size: 16
                                })
                            }), (0,
                            F.jsx)(`input`, {
                                type: `text`,
                                placeholder: `Subject`,
                                value: r.subject,
                                onChange: e => i({
                                    ...r,
                                    subject: e.target.value
                                }),
                                className: `w-full bg-black border border-white/5 rounded-lg py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/20 focus:border-red-500/50 focus:outline-none transition-all font-inter`
                            })]
                        }), (0,
                        F.jsxs)(`div`, {
                            className: `relative`,
                            children: [(0,
                            F.jsx)(`div`, {
                                className: `absolute top-4 left-4 pointer-events-none text-white/20`,
                                children: (0,
                                F.jsx)(ne, {
                                    size: 16
                                })
                            }), (0,
                            F.jsx)(`textarea`, {
                                placeholder: `Your Message`,
                                rows: 4,
                                value: r.message,
                                onChange: e => i({
                                    ...r,
                                    message: e.target.value
                                }),
                                className: `w-full bg-black border border-white/5 rounded-lg py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/20 focus:border-red-500/50 focus:outline-none transition-all font-inter resize-none`
                            })]
                        }), l && (0,
                        F.jsx)(`p`, {
                            className: `text-xs text-red-500 font-inter`,
                            children: l
                        }), s && (0,
                        F.jsx)(`p`, {
                            className: `text-xs text-green-500 font-inter`,
                            children: `Message sent successfully!`
                        }), (0,
                        F.jsxs)(`button`, {
                            onClick: async () => {
                                if (r.honeypot) {
                                    u(`Spam detected.`);
                                    return
                                }
                                if (!r.name || !r.email || !r.message) {
                                    u(`Please fill in all required fields.`);
                                    return
                                }
                                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) {
                                    u(`Please enter a valid email address.`);
                                    return
                                }
                                if (r.message.length < 10) {
                                    u(`Message must be at least 10 characters.`);
                                    return
                                }
                                let e = localStorage.getItem(`lastEmailSent`)
                                  , n = Date.now();
                                if (e && n - parseInt(e) < 300 * 1e3) {
                                    u(`Please wait ${Math.ceil((300 * 1e3 - (n - parseInt(e))) / 1e3 / 60)} minute(s) before sending another message.`);
                                    return
                                }
                                o(!0),
                                u(``);
                                try {
                                    let e = await fetch(`/api/send-message`, {
                                        method: `POST`,
                                        headers: {
                                            "Content-Type": `application/json`
                                        },
                                        body: JSON.stringify(r)
                                    })
                                      , a = await e.json();
                                    if (!e.ok)
                                        throw Error(a.error || `Failed to send message`);
                                    c(!0),
                                    localStorage.setItem(`lastEmailSent`, n.toString()),
                                    i({
                                        name: ``,
                                        email: ``,
                                        subject: ``,
                                        message: ``,
                                        honeypot: ``
                                    }),
                                    setTimeout( () => {
                                        c(!1),
                                        t(!1)
                                    }
                                    , 2e3)
                                } catch (e) {
                                    u(e instanceof Error ? e.message : `An unknown error occurred`)
                                } finally {
                                    o(!1)
                                }
                            }
                            ,
                            disabled: a || s,
                            className: `w-full py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg text-sm font-bold font-satoshi flex justify-between items-center px-6 hover:from-red-500 hover:to-red-400 transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)] ${a || s ? `opacity-50 cursor-not-allowed` : ``}`,
                            children: [(0,
                            F.jsx)(`span`, {
                                children: a ? `Sending...` : s ? `Sent!` : `Submit Message`
                            }), (0,
                            F.jsx)(D, {
                                size: 16
                            })]
                        })]
                    })]
                })]
            })
        })]
    })
}
, Nh, Ph, Fh, Ih, Lh, Rh, zh, Bh, Vh = function() {
    return Nh || typeof window < `u` && (Nh = window.gsap)
}, Hh = {}, Uh = function(e) {
    return Math.round(e * 1e4) / 1e4
}, Wh = function(e) {
    return Bh(e).id
}, Gh = function(e) {
    return Hh[Wh(typeof e == `string` ? Fh(e)[0] : e)]
}, Kh = function(e) {
    var t = Lh, n;
    if (e - zh >= .05)
        for (zh = e; t; )
            n = t.g(t.t, t.p),
            (n !== t.v1 || e - t.t1 > .2) && (t.v2 = t.v1,
            t.v1 = n,
            t.t2 = t.t1,
            t.t1 = e),
            t = t._next
}, qh = {
    deg: 360,
    rad: Math.PI * 2
}, Jh = function() {
    Nh = Vh(),
    Nh && (Fh = Nh.utils.toArray,
    Ih = Nh.utils.getUnit,
    Bh = Nh.core.getCache,
    Rh = Nh.ticker,
    Ph = 1)
}, Yh = function(e, t, n, r) {
    this.t = e,
    this.p = t,
    this.g = e._gsap.get,
    this.rCap = qh[n || Ih(this.g(e, t))],
    this.v1 = this.v2 = this.g(e, t),
    this.t1 = this.t2 = Rh.time,
    r && (this._next = r,
    r._prev = this)
}, Xh = function() {
    function e(e, t) {
        Ph || Jh(),
        this.target = Fh(e)[0],
        Hh[Wh(this.target)] = this,
        this._props = {},
        t && this.add(t)
    }
    e.register = function(e) {
        Nh = e,
        Jh()
    }
    ;
    var t = e.prototype;
    return t.get = function(e, t) {
        var n = this._props[e] || console.warn(`Not tracking ` + e + ` velocity.`)
          , r = parseFloat(t ? n.v1 : n.g(n.t, n.p)) - parseFloat(n.v2)
          , i = n.rCap;
        return i && (r %= i,
        r !== r % (i / 2) && (r = r < 0 ? r + i : r - i)),
        Uh(r / ((t ? n.t1 : Rh.time) - n.t2))
    }
    ,
    t.getAll = function() {
        var e = {}, t = this._props, n;
        for (n in t)
            e[n] = this.get(n);
        return e
    }
    ,
    t.isTracking = function(e) {
        return e in this._props
    }
    ,
    t.add = function(e, t) {
        var n = this._props[e];
        n ? (n.v1 = n.v2 = n.g(n.t, n.p),
        n.t1 = n.t2 = Rh.time) : (Lh || (Rh.add(Kh),
        zh = Rh.time),
        Lh = this._props[e] = new Yh(this.target,e,t,Lh))
    }
    ,
    t.remove = function(e) {
        var t = this._props[e], n, r;
        t && (n = t._prev,
        r = t._next,
        n && (n._next = r),
        r ? r._prev = n : Lh === t && (Rh.remove(Kh),
        Lh = 0),
        delete this._props[e])
    }
    ,
    t.kill = function(e) {
        for (var t in this._props)
            this.remove(t);
        e || delete Hh[Wh(this.target)]
    }
    ,
    e.track = function(t, n, r) {
        Ph || Jh();
        for (var i = [], a = Fh(t), o = n.split(`,`), s = (r || ``).split(`,`), c = a.length, l, u; c--; ) {
            for (l = Gh(a[c]) || new e(a[c]),
            u = o.length; u--; )
                l.add(o[u], s[u] || s[0]);
            i.push(l)
        }
        return i
    }
    ,
    e.untrack = function(e, t) {
        var n = t && t.split(`,`);
        Fh(e).forEach(function(e) {
            var t = Gh(e);
            t && (n ? n.forEach(function(e) {
                return t.remove(e)
            }) : t.kill(1))
        })
    }
    ,
    e.isTracking = function(e, t) {
        var n = Gh(e);
        return n && n.isTracking(t)
    }
    ,
    e.getVelocity = function(e, t) {
        var n = Gh(e);
        return !n || !n.isTracking(t) ? console.warn(`Not tracking velocity of ` + t) : n.get(t)
    }
    ,
    e
}();
Xh.getByTarget = Gh,
Vh() && Nh.registerPlugin(Xh);
var Zh, Qh, $h, eg, tg, ng, rg, ig, ag, og, sg, cg, lg, ug, dg = Xh.getByTarget, fg = function() {
    return Zh || typeof window < `u` && (Zh = window.gsap) && Zh.registerPlugin && Zh
}, pg = function(e) {
    return typeof e == `string`
}, mg = function(e) {
    return typeof e == `number`
}, hg = function(e) {
    return typeof e == `object`
}, gg = function(e) {
    return typeof e == `function`
}, _g = 1, vg = Array.isArray, yg = function(e) {
    return e
}, bg = 1e10, xg = 1 / bg, Sg = .05, Cg = function(e) {
    return Math.round(e * 1e4) / 1e4
}, wg = function(e, t, n) {
    for (var r in t)
        !(r in e) && r !== n && (e[r] = t[r]);
    return e
}, Tg = function e(t) {
    var n = {}, r, i;
    for (r in t)
        n[r] = hg(i = t[r]) && !vg(i) ? e(i) : i;
    return n
}, Eg = function(e, t, n, r, i) {
    var a = t.length, o = 0, s = bg, c, l, u, d;
    if (hg(e)) {
        for (; a--; ) {
            for (u in c = t[a],
            l = 0,
            e)
                d = c[u] - e[u],
                l += d * d;
            l < s && (o = a,
            s = l)
        }
        if ((i || bg) < bg && i < Math.sqrt(s))
            return e
    } else
        for (; a--; )
            c = t[a],
            l = c - e,
            l < 0 && (l = -l),
            l < s && c >= r && c <= n && (o = a,
            s = l);
    return t[o]
}, Dg = function(e, t, n, r, i, a, o) {
    if (e.end === `auto`)
        return e;
    var s = e.end, c, l;
    if (n = isNaN(n) ? bg : n,
    r = isNaN(r) ? -bg : r,
    hg(t)) {
        if (c = t.calculated ? t : (gg(s) ? s(t, o) : Eg(t, s, n, r, a)) || t,
        !t.calculated) {
            for (l in c)
                t[l] = c[l];
            t.calculated = !0
        }
        c = c[i]
    } else
        c = gg(s) ? s(t, o) : vg(s) ? Eg(t, s, n, r, a) : parseFloat(s);
    return c > n ? c = n : c < r && (c = r),
    {
        max: c,
        min: c,
        unitFactor: e.unitFactor
    }
}, Og = function(e, t, n) {
    return isNaN(e[t]) ? n : +e[t]
}, kg = function(e, t) {
    return t * Sg * e / og
}, Ag = function(e, t, n) {
    return Math.abs((t - e) * og / n / Sg)
}, jg = {
    resistance: 1,
    checkpoint: 1,
    preventOvershoot: 1,
    linkedProps: 1,
    radius: 1,
    duration: 1
}, Mg = function(e, t, n, r) {
    if (t.linkedProps) {
        var i = t.linkedProps.split(`,`), a = {}, o, s, c, l, u, d;
        for (o = 0; o < i.length; o++)
            s = i[o],
            c = t[s],
            c && (mg(c.velocity) ? l = c.velocity : (u ||= dg(e),
            l = u && u.isTracking(s) ? u.get(s) : 0),
            d = Math.abs(l / Og(c, `resistance`, r)),
            a[s] = parseFloat(n(e, s)) + kg(l, d));
        return a
    }
}, Ng = function(e, t, n, r, i, a) {
    if (n === void 0 && (n = 10),
    r === void 0 && (r = .2),
    i === void 0 && (i = 1),
    a === void 0 && (a = 0),
    pg(e) && (e = eg(e)[0]),
    !e)
        return 0;
    var o = 0, s = bg, c = t.inertia || t, l = ag(e).get, u = Og(c, `resistance`, ng.resistance), d, f, p, m, h, g, _, v, y, b = Mg(e, c, l, u);
    for (d in c)
        jg[d] || (f = c[d],
        hg(f) || (v ||= dg(e),
        v && v.isTracking(d) ? f = mg(f) ? {
            velocity: f
        } : {
            velocity: v.get(d)
        } : (m = +f || 0,
        p = Math.abs(m / u))),
        hg(f) && (mg(f.velocity) ? m = f.velocity : (v ||= dg(e),
        m = v && v.isTracking(d) ? v.get(d) : 0),
        p = sg(r, n, Math.abs(m / Og(f, `resistance`, u))),
        h = parseFloat(l(e, d)) || 0,
        g = h + kg(m, p),
        `end`in f && (f = Dg(f, b && d in b ? b : g, f.max, f.min, d, c.radius, m),
        a && (cg === t && (cg = c = Tg(t)),
        c[d] = wg(f, c[d], `end`))),
        `max`in f && g > +f.max + xg ? (y = f.unitFactor || ng.unitFactors[d] || 1,
        _ = h > f.max && f.min !== f.max || m * y > -15 && m * y < 45 ? r + (n - r) * .1 : Ag(h, f.max, m),
        _ + i < s && (s = _ + i)) : `min`in f && g < +f.min - xg && (y = f.unitFactor || ng.unitFactors[d] || 1,
        _ = h < f.min && f.min !== f.max || m * y > -45 && m * y < 15 ? r + (n - r) * .1 : Ag(h, f.min, m),
        _ + i < s && (s = _ + i)),
        _ > o && (o = _)),
        p > o && (o = p));
    return o > s && (o = s),
    o > n ? n : o < r ? r : o
}, Pg = function() {
    Zh = fg(),
    Zh && ($h = Zh.parseEase,
    eg = Zh.utils.toArray,
    rg = Zh.utils.getUnit,
    ag = Zh.core.getCache,
    sg = Zh.utils.clamp,
    lg = Zh.core.getStyleSaver,
    ug = Zh.core.reverting || function() {}
    ,
    tg = $h(`power3`),
    og = tg(.05),
    ig = Zh.core.PropTween,
    Zh.config({
        resistance: 100,
        unitFactors: {
            time: 1e3,
            totalTime: 1e3,
            progress: 1e3,
            totalProgress: 1e3
        }
    }),
    ng = Zh.config(),
    Zh.registerPlugin(Xh),
    Qh = 1)
}, Fg = {
    version: `3.15.0`,
    name: `inertia`,
    register: function(e) {
        Zh = e,
        Pg()
    },
    init: function(e, t, n, r, i) {
        Qh || Pg();
        var a = dg(e);
        if (t === `auto`) {
            if (!a) {
                console.warn(`No inertia tracking on ` + e + `. InertiaPlugin.track(target) first.`);
                return
            }
            t = a.getAll()
        }
        this.styles = lg && typeof e.style == `object` && lg(e),
        this.target = e,
        this.tween = n,
        cg = t;
        var o = e._gsap, s = o.get, c = t.duration, l = hg(c), u = t.preventOvershoot || l && c.overshoot === 0, d = Og(t, `resistance`, ng.resistance), f = mg(c) ? c : Ng(e, t, l && c.max || 10, l && c.min || .2, l && `overshoot`in c ? +c.overshoot : +!u, !0), p, m, h, g, _, v, y, b, x;
        for (p in t = cg,
        cg = 0,
        x = Mg(e, t, s, d),
        t)
            jg[p] || (m = t[p],
            gg(m) && (m = m(r, e, i)),
            mg(m) ? _ = m : hg(m) && !isNaN(m.velocity) ? _ = +m.velocity : a && a.isTracking(p) ? _ = a.get(p) : console.warn(`ERROR: No velocity was defined for ` + e + ` property: ` + p),
            v = kg(_, f),
            b = 0,
            h = s(e, p),
            g = rg(h),
            h = parseFloat(h),
            hg(m) && (y = h + v,
            `end`in m && (m = Dg(m, x && p in x ? x : y, m.max, m.min, p, t.radius, _)),
            `max`in m && +m.max < y ? u || m.preventOvershoot ? v = m.max - h : b = m.max - h - v : `min`in m && +m.min > y && (u || m.preventOvershoot ? v = m.min - h : b = m.min - h - v)),
            this._props.push(p),
            this.styles && this.styles.save(p),
            this._pt = new ig(this._pt,e,p,h,0,yg,0,o.set(e, p, this)),
            this._pt.u = g || 0,
            this._pt.c1 = v,
            this._pt.c2 = b);
        return n.duration(f),
        _g
    },
    render: function(e, t) {
        var n = t._pt;
        if (e = tg(t.tween._time / t.tween._dur),
        e || !ug())
            for (; n; )
                n.set(n.t, n.p, Cg(n.s + n.c1 * e + n.c2 * e * e) + n.u, n.d, e),
                n = n._next;
        else
            t.styles.revert()
    }
};
`track,untrack,isTracking,getVelocity,getByTarget`.split(`,`).forEach(function(e) {
    return Fg[e] = Xh[e]
}),
fg() && Zh.registerPlugin(Fg),
typeof window < `u` && $.registerPlugin(Fg);
var Ig = (e, t) => {
    let n = 0;
    return function(...r) {
        let i = performance.now();
        i - n >= t && (n = i,
        e.apply(this, r))
    }
}
;
function Lg(e) {
    let t = e.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})?$/i);
    return t ? {
        r: parseInt(t[1], 16),
        g: parseInt(t[2], 16),
        b: parseInt(t[3], 16),
        a: t[4] ? parseInt(t[4], 16) / 255 : 1
    } : {
        r: 0,
        g: 0,
        b: 0,
        a: 1
    }
}
var Rg = ({dotSize: e=3, gap: t=25, baseColor: n=`#cdccd214`, activeColor: r=`#ef4444ff`, proximity: i=150, speedTrigger: a=100, shockRadius: o=250, shockStrength: s=5, maxSpeed: c=5e3, resistance: l=750, returnDuration: u=1.5, className: d=``, style: f}) => {
    let p = (0,
    S.useRef)(null)
      , m = (0,
    S.useRef)(null)
      , h = (0,
    S.useRef)([])
      , g = (0,
    S.useRef)({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        speed: 0,
        lastTime: 0,
        lastX: 0,
        lastY: 0
    })
      , _ = (0,
    S.useMemo)( () => Lg(n), [n])
      , v = (0,
    S.useMemo)( () => Lg(r), [r])
      , y = (0,
    S.useMemo)( () => {
        if (typeof window > `u` || !window.Path2D)
            return null;
        let t = new Path2D;
        return t.arc(0, 0, e / 2, 0, Math.PI * 2),
        t
    }
    , [e])
      , b = (0,
    S.useCallback)( () => {
        let n = p.current
          , r = m.current;
        if (!n || !r)
            return;
        let {width: i, height: a} = n.getBoundingClientRect()
          , o = window.devicePixelRatio || 1;
        r.width = i * o,
        r.height = a * o,
        r.style.width = `${i}px`,
        r.style.height = `${a}px`;
        let s = r.getContext(`2d`);
        s && s.scale(o, o);
        let c = Math.floor((i + t) / (e + t))
          , l = Math.floor((a + t) / (e + t))
          , u = e + t
          , d = u * c - t
          , f = u * l - t
          , g = i - d
          , _ = a - f
          , v = g / 2 + e / 2
          , y = _ / 2 + e / 2
          , b = [];
        for (let e = 0; e < l; e++)
            for (let t = 0; t < c; t++) {
                let n = v + t * u
                  , r = y + e * u;
                b.push({
                    cx: n,
                    cy: r,
                    xOffset: 0,
                    yOffset: 0,
                    _inertiaApplied: !1
                })
            }
        h.current = b
    }
    , [e, t]);
    return (0,
    S.useEffect)( () => {
        if (!y)
            return;
        let e, t = i * i, r = () => {
            let a = m.current;
            if (!a)
                return;
            let o = a.getContext(`2d`);
            if (!o)
                return;
            o.clearRect(0, 0, a.width, a.height);
            let {x: s, y: c} = g.current;
            for (let e of h.current) {
                let r = e.cx + e.xOffset
                  , a = e.cy + e.yOffset
                  , l = e.cx - s
                  , u = e.cy - c
                  , d = l * l + u * u
                  , f = n;
                if (d <= t) {
                    let e = 1 - Math.sqrt(d) / i;
                    f = `rgba(${Math.round(_.r + (v.r - _.r) * e)},${Math.round(_.g + (v.g - _.g) * e)},${Math.round(_.b + (v.b - _.b) * e)},${_.a + (v.a - _.a) * e})`
                }
                o.save(),
                o.translate(r, a),
                o.fillStyle = f,
                o.fill(y),
                o.restore()
            }
            e = requestAnimationFrame(r)
        }
        ;
        return r(),
        () => cancelAnimationFrame(e)
    }
    , [i, n, v, _, y]),
    (0,
    S.useEffect)( () => {
        b();
        let e = null;
        return `ResizeObserver`in window ? (e = new ResizeObserver(b),
        p.current && e.observe(p.current)) : window.addEventListener(`resize`, b),
        () => {
            e ? e.disconnect() : window.removeEventListener(`resize`, b)
        }
    }
    , [b]),
    (0,
    S.useEffect)( () => {
        let e = e => {
            let t = performance.now()
              , n = g.current
              , r = n.lastTime ? t - n.lastTime : 16
              , o = e.clientX - n.lastX
              , s = e.clientY - n.lastY
              , d = o / r * 1e3
              , f = s / r * 1e3
              , p = Math.hypot(d, f);
            if (p > c) {
                let e = c / p;
                d *= e,
                f *= e,
                p = c
            }
            n.lastTime = t,
            n.lastX = e.clientX,
            n.lastY = e.clientY,
            n.vx = d,
            n.vy = f,
            n.speed = p;
            let _ = m.current.getBoundingClientRect();
            n.x = e.clientX - _.left,
            n.y = e.clientY - _.top;
            for (let e of h.current) {
                let t = Math.hypot(e.cx - n.x, e.cy - n.y);
                if (p > a && t < i && !e._inertiaApplied) {
                    e._inertiaApplied = !0,
                    $.killTweensOf(e);
                    let t = e.cx - n.x + d * .005
                      , r = e.cy - n.y + f * .005;
                    $.to(e, {
                        inertia: {
                            xOffset: t,
                            yOffset: r,
                            resistance: l
                        },
                        onComplete: () => {
                            $.to(e, {
                                xOffset: 0,
                                yOffset: 0,
                                duration: u,
                                ease: `elastic.out(1,0.75)`
                            }),
                            e._inertiaApplied = !1
                        }
                    })
                }
            }
        }
          , t = e => {
            let t = m.current.getBoundingClientRect()
              , n = e.clientX - t.left
              , r = e.clientY - t.top;
            for (let e of h.current) {
                let t = Math.hypot(e.cx - n, e.cy - r);
                if (t < o && !e._inertiaApplied) {
                    e._inertiaApplied = !0,
                    $.killTweensOf(e);
                    let i = Math.max(0, 1 - t / o)
                      , a = (e.cx - n) * s * i
                      , c = (e.cy - r) * s * i;
                    $.to(e, {
                        inertia: {
                            xOffset: a,
                            yOffset: c,
                            resistance: l
                        },
                        onComplete: () => {
                            $.to(e, {
                                xOffset: 0,
                                yOffset: 0,
                                duration: u,
                                ease: `elastic.out(1,0.75)`
                            }),
                            e._inertiaApplied = !1
                        }
                    })
                }
            }
        }
          , n = Ig(e, 50);
        return window.addEventListener(`mousemove`, n, {
            passive: !0
        }),
        window.addEventListener(`click`, t),
        () => {
            window.removeEventListener(`mousemove`, n),
            window.removeEventListener(`click`, t)
        }
    }
    , [c, a, i, l, u, o, s]),
    (0,
    F.jsx)(`section`, {
        className: `dot-grid ${d}`,
        style: f,
        children: (0,
        F.jsx)(`div`, {
            ref: p,
            className: `dot-grid__wrap`,
            children: (0,
            F.jsx)(`canvas`, {
                ref: m,
                className: `dot-grid__canvas`
            })
        })
    })
}
  , zg = [{
    id: `profile`,
    icon: ae,
    label: `HOME`
}, {
    id: `projects`,
    icon: A,
    label: `PROJECTS`
}, {
    id: `experience`,
    icon: k,
    label: `EXPERIENCE`
}, {
    id: `contact`,
    icon: te,
    label: `CONTACT`
}]
  , Bg = ({item: e, activeTab: t, setActiveTab: n, mouseX: r, isMobile: i}) => {
    let a = (0,
    S.useRef)(null)
      , [o,s] = (0,
    S.useState)(!1)
      , c = (0,
    S.useRef)(null)
      , l = t === e.id
      , u = nu(su(su(r, e => {
        let t = a.current?.getBoundingClientRect() ?? {
            x: 0,
            width: 0
        };
        return e - t.x - t.width / 2
    }
    ), [-150, 0, 150], [60, 100, 60]), {
        mass: .1,
        stiffness: 150,
        damping: 12
    })
      , d = () => {
        n(e.id),
        r.set(1 / 0),
        s(!0),
        c.current && window.clearTimeout(c.current),
        c.current = window.setTimeout( () => s(!1), 1500)
    }
    ;
    return (0,
    F.jsx)(J.div, {
        ref: a,
        onClick: d,
        style: {
            width: u
        },
        className: `aspect-square relative flex items-center justify-center cursor-pointer group cursor-target`,
        children: (0,
        F.jsxs)(J.div, {
            onClick: d,
            style: {
                width: u,
                height: u,
                y: su(u, [60, 100], [0, -20])
            },
            className: `absolute bottom-0 rounded-xl transition-colors duration-300 flex items-center justify-center shadow-lg z-10`,
            children: [(0,
            F.jsx)(`div`, {
                className: `absolute inset-0 rounded-xl transition-colors duration-300 bg-[#0a0a0a] ${l ? `border border-[var(--theme-accent)] shadow-[0_0_20px_rgba(var(--theme-accent-rgb),0.25)]` : `border border-white/10 group-hover:border-white/20`}`
            }), l && (0,
            F.jsx)(`div`, {
                className: `absolute inset-0 rounded-xl bg-[var(--theme-accent)]/20 pointer-events-none`
            }), (0,
            F.jsx)(`div`, {
                className: `relative z-10 transition-all duration-300 ${l ? `text-[var(--theme-accent)] scale-110` : `text-tier-3 group-hover:text-tier-1`}`,
                children: (0,
                F.jsx)(e.icon, {
                    size: 24,
                    strokeWidth: l ? 2.5 : 2
                })
            }), (0,
            F.jsx)(`div`, {
                className: `absolute -top-14 left-1/2 -translate-x-1/2 transition-all duration-300 pointer-events-none ${o ? `opacity-100 translate-y-0` : `opacity-0 translate-y-2`} ${i ? `` : `group-hover:opacity-100 group-hover:translate-y-0`}`,
                children: (0,
                F.jsx)(`div`, {
                    className: `bg-[#0a0a0a] border border-white/10 px-2.5 py-1 rounded-lg whitespace-nowrap`,
                    children: (0,
                    F.jsx)(`span`, {
                        className: `text-[9px] font-bold tracking-[.2em] text-white uppercase`,
                        children: e.label
                    })
                })
            })]
        })
    })
}
  , Vg = ({activeTab: e, setActiveTab: t, isDockVisible: n, setIsDockVisible: r}) => {
    let i = $l(1 / 0)
      , [a,o] = (0,
    S.useState)(!1)
      , [s,c] = (0,
    S.useState)(!1);
    return (0,
    S.useEffect)( () => {
        let e = () => c(window.innerWidth < 1024);
        return e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
    }
    , []),
    (0,
    S.useEffect)( () => {
        let e = setTimeout( () => {
            r(!0),
            setTimeout( () => r(!1), 2e3)
        }
        , 500);
        return () => clearTimeout(e)
    }
    , []),
    (0,
    S.useEffect)( () => {
        let e = e => {
            window.innerHeight - e.clientY < 35 ? r(!0) : a || r(!1)
        }
        ;
        return window.addEventListener(`mousemove`, e),
        () => window.removeEventListener(`mousemove`, e)
    }
    , [a, r]),
    (0,
    F.jsx)(`div`, {
        className: `fixed bottom-0 left-0 right-0 h-32 z-[200] pointer-events-none flex justify-center items-end pb-3 lg:pb-5`,
        onMouseEnter: () => o(!0),
        onMouseLeave: () => {
            o(!1),
            r(!1)
        }
        ,
        children: (0,
        F.jsxs)(J.div, {
            onMouseMove: e => i.set(e.pageX),
            onMouseLeave: () => i.set(1 / 0),
            initial: {
                y: 100,
                opacity: 0
            },
            animate: {
                y: n || a || s ? 0 : 75,
                opacity: 1
            },
            transition: {
                type: `spring`,
                stiffness: 260,
                damping: 25
            },
            className: `flex items-end gap-4 p-2 px-4 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl relative pointer-events-auto h-[76px]`,
            children: [(0,
            F.jsx)(`div`, {
                className: `absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[var(--theme-accent)]/20 to-transparent`
            }), zg.map(n => (0,
            F.jsx)(Bg, {
                item: n,
                activeTab: e,
                setActiveTab: t,
                mouseX: i,
                isMobile: s
            }, n.id))]
        })
    })
}
  , Hg = ({targetSelector: e=`.cursor-target, button, a, .cursor-pointer, [role="button"]`, spinDuration: t=2, hideDefaultCursor: n=!0, hoverDuration: r=.2, parallaxOn: i=!0}) => {
    let a = (0,
    S.useRef)(null)
      , o = (0,
    S.useRef)(null)
      , s = (0,
    S.useRef)(null)
      , c = (0,
    S.useRef)(null)
      , l = (0,
    S.useRef)(!1)
      , u = (0,
    S.useRef)(null)
      , d = (0,
    S.useRef)(null)
      , f = (0,
    S.useRef)(0)
      , p = (0,
    S.useMemo)( () => {
        if (typeof window > `u`)
            return !1;
        let e = `ontouchstart`in window || navigator.maxTouchPoints > 0
          , t = window.innerWidth <= 768
          , n = navigator.userAgent || navigator.vendor || window.opera
          , r = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(n.toLowerCase());
        return e && t || r
    }
    , [])
      , m = (0,
    S.useMemo)( () => ({
        borderWidth: 3,
        cornerSize: 12
    }), [])
      , h = (0,
    S.useCallback)( (e, t) => {
        a.current && $.to(a.current, {
            x: e,
            y: t,
            duration: .04,
            ease: `power2.out`
        })
    }
    , []);
    return (0,
    S.useEffect)( () => {
        if (p || !a.current)
            return;
        let g = document.body.style.cursor;
        n && document.body.classList.add(`hide-cursor-global`);
        let _ = a.current;
        o.current = _.querySelectorAll(`.target-cursor-corner`);
        let v = null
          , y = null
          , b = null
          , x = e => {
            y && e.removeEventListener(`mouseleave`, y),
            y = null
        }
        ;
        $.set(_, {
            xPercent: -50,
            yPercent: -50,
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        }),
        s.current && s.current.kill(),
        s.current = $.timeline({
            repeat: -1
        }).to(_, {
            rotation: `+=360`,
            duration: t,
            ease: `none`
        }),
        d.current = () => {
            if (v && !document.body.contains(v)) {
                y && y();
                return
            }
            if (!u.current || !a.current || !o.current)
                return;
            let e = f.current;
            if (e === 0)
                return;
            let t = $.getProperty(a.current, `x`)
              , n = $.getProperty(a.current, `y`);
            Array.from(o.current).forEach( (r, a) => {
                let o = $.getProperty(r, `x`)
                  , s = $.getProperty(r, `y`)
                  , c = u.current[a].x - t
                  , l = u.current[a].y - n
                  , d = o + (c - o) * e
                  , f = s + (l - s) * e
                  , p = e >= .99 ? i ? .1 : 0 : .02;
                $.to(r, {
                    x: d,
                    y: f,
                    duration: p,
                    ease: p === 0 ? `none` : `power1.out`,
                    overwrite: `auto`
                })
            }
            )
        }
        ;
        let S = e => h(e.clientX, e.clientY);
        window.addEventListener(`mousemove`, S);
        let C = () => {
            if (!v || !a.current)
                return;
            let t = $.getProperty(a.current, `x`)
              , n = $.getProperty(a.current, `y`)
              , r = document.elementFromPoint(t, n);
            r && (r === v || r.closest(e) === v) || y && y()
        }
        ;
        window.addEventListener(`scroll`, C, {
            passive: !0
        });
        let w = () => {
            c.current && ($.to(c.current, {
                scale: .7,
                duration: .3
            }),
            $.to(a.current, {
                scale: .9,
                duration: .2
            }))
        }
          , T = () => {
            c.current && ($.to(c.current, {
                scale: 1,
                duration: .3
            }),
            $.to(a.current, {
                scale: 1,
                duration: .2
            }))
        }
        ;
        window.addEventListener(`mousedown`, w),
        window.addEventListener(`mouseup`, T);
        let E = n => {
            let i = n.target
              , c = []
              , p = i;
            for (; p && p !== document.body; )
                p.matches(e) && c.push(p),
                p = p.parentElement;
            let h = c[0] || null;
            if (!h || !a.current || !o.current || v === h)
                return;
            v && x(v),
            b &&= (clearTimeout(b),
            null),
            v = h;
            let g = Array.from(o.current);
            g.forEach(e => $.killTweensOf(e)),
            $.killTweensOf(a.current, `rotation`),
            s.current?.pause(),
            $.set(a.current, {
                rotation: 0
            });
            let _ = h.getBoundingClientRect()
              , {borderWidth: S, cornerSize: C} = m
              , w = $.getProperty(a.current, `x`)
              , T = $.getProperty(a.current, `y`);
            u.current = [{
                x: _.left - S,
                y: _.top - S
            }, {
                x: _.right + S - C,
                y: _.top - S
            }, {
                x: _.right + S - C,
                y: _.bottom + S - C
            }, {
                x: _.left - S,
                y: _.bottom + S - C
            }],
            l.current = !0,
            $.ticker.add(d.current),
            $.to(f, {
                current: 1,
                duration: r,
                ease: `power2.out`
            }),
            g.forEach( (e, t) => {
                $.to(e, {
                    x: u.current[t].x - w,
                    y: u.current[t].y - T,
                    duration: .2,
                    ease: `power2.out`
                })
            }
            );
            let E = () => {
                if ($.ticker.remove(d.current),
                l.current = !1,
                u.current = null,
                $.set(f, {
                    current: 0,
                    overwrite: !0
                }),
                v = null,
                o.current) {
                    let e = Array.from(o.current);
                    $.killTweensOf(e);
                    let {cornerSize: t} = m
                      , n = [{
                        x: -t * 1.5,
                        y: -t * 1.5
                    }, {
                        x: t * .5,
                        y: -t * 1.5
                    }, {
                        x: t * .5,
                        y: t * .5
                    }, {
                        x: -t * 1.5,
                        y: t * .5
                    }]
                      , r = $.timeline();
                    e.forEach( (e, t) => {
                        r.to(e, {
                            x: n[t].x,
                            y: n[t].y,
                            duration: .3,
                            ease: `power3.out`
                        }, 0)
                    }
                    )
                }
                b = setTimeout( () => {
                    if (!v && a.current && s.current) {
                        let e = $.getProperty(a.current, `rotation`) % 360;
                        s.current.kill(),
                        s.current = $.timeline({
                            repeat: -1
                        }).to(a.current, {
                            rotation: `+=360`,
                            duration: t,
                            ease: `none`
                        }),
                        $.to(a.current, {
                            rotation: e + 360,
                            duration: t * (1 - e / 360),
                            ease: `none`,
                            onComplete: () => {
                                s.current?.restart()
                            }
                        })
                    }
                    b = null
                }
                , 50),
                x(h)
            }
            ;
            y = E,
            h.addEventListener(`mouseleave`, E)
        }
        ;
        return window.addEventListener(`mouseover`, E, {
            passive: !0
        }),
        () => {
            d.current && $.ticker.remove(d.current),
            window.removeEventListener(`mousemove`, S),
            window.removeEventListener(`mouseover`, E),
            window.removeEventListener(`scroll`, C),
            window.removeEventListener(`mousedown`, w),
            window.removeEventListener(`mouseup`, T),
            v && x(v),
            s.current?.kill(),
            document.body.classList.remove(`hide-cursor-global`),
            document.body.style.cursor = g,
            l.current = !1,
            u.current = null,
            f.current = 0
        }
    }
    , [e, t, h, m, n, p, r, i]),
    (0,
    S.useEffect)( () => {
        p || !a.current || !s.current || s.current.isActive() && (s.current.kill(),
        s.current = $.timeline({
            repeat: -1
        }).to(a.current, {
            rotation: `+=360`,
            duration: t,
            ease: `none`
        }))
    }
    , [t, p]),
    p ? null : (0,
    F.jsxs)(`div`, {
        ref: a,
        className: `target-cursor-wrapper`,
        children: [(0,
        F.jsx)(`div`, {
            ref: c,
            className: `target-cursor-dot`
        }), (0,
        F.jsx)(`div`, {
            className: `target-cursor-corner corner-tl`
        }), (0,
        F.jsx)(`div`, {
            className: `target-cursor-corner corner-tr`
        }), (0,
        F.jsx)(`div`, {
            className: `target-cursor-corner corner-br`
        }), (0,
        F.jsx)(`div`, {
            className: `target-cursor-corner corner-bl`
        })]
    })
}
  , Ug = () => {
    window.va || (window.va = function(...e) {
        window.vaq || (window.vaq = []),
        window.vaq.push(e)
    }
    )
}
  , Wg = `@vercel/analytics`
  , Gg = `2.0.1`;
function Kg() {
    return typeof window < `u`
}
function qg() {
    return `production`
}
function Jg(e=`auto`) {
    if (e === `auto`) {
        window.vam = qg();
        return
    }
    window.vam = e
}
function Yg() {
    return (Kg() ? window.vam : qg()) || `production`
}
function Xg() {
    return Yg() === `development`
}
function Zg(e) {
    return e.scriptSrc ? $g(e.scriptSrc) : Xg() ? `https://va.vercel-scripts.com/v1/script.debug.js` : e.basePath ? $g(`${e.basePath}/insights/script.js`) : `/_vercel/insights/script.js`
}
function Qg(e, t) {
    let n = e;
    if (t)
        try {
            n = {
                ...JSON.parse(t)?.analytics,
                ...e
            }
        } catch {}
    Jg(n.mode);
    let r = {
        sdkn: Wg + (n.framework ? `/${n.framework}` : ``),
        sdkv: Gg
    };
    return n.disableAutoTrack && (r.disableAutoTrack = `1`),
    n.viewEndpoint && (r.viewEndpoint = $g(n.viewEndpoint)),
    n.eventEndpoint && (r.eventEndpoint = $g(n.eventEndpoint)),
    n.sessionEndpoint && (r.sessionEndpoint = $g(n.sessionEndpoint)),
    Xg() && n.debug === !1 && (r.debug = `false`),
    n.dsn && (r.dsn = n.dsn),
    n.endpoint ? r.endpoint = n.endpoint : n.basePath && (r.endpoint = $g(`${n.basePath}/insights`)),
    {
        beforeSend: n.beforeSend,
        src: Zg(n),
        dataset: r
    }
}
function $g(e) {
    return e.startsWith(`http://`) || e.startsWith(`https://`) || e.startsWith(`/`) ? e : `/${e}`
}
function e_(e={
    debug: !0
}, t) {
    var n;
    if (!Kg())
        return;
    let {beforeSend: r, src: i, dataset: a} = Qg(e, t);
    if (Ug(),
    r && ((n = window.va) == null || n.call(window, `beforeSend`, r)),
    document.head.querySelector(`script[src*="${i}"]`))
        return;
    let o = document.createElement(`script`);
    o.src = i;
    for (let[e,t] of Object.entries(a))
        o.dataset[e] = t;
    o.defer = !0,
    o.onerror = () => {
        let e = Xg() ? `Please check if any ad blockers are enabled and try again.` : `Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.`;
        console.log(`[Vercel Web Analytics] Failed to load script from ${i}. ${e}`)
    }
    ,
    document.head.appendChild(o)
}
// e_();
function t_() {
    let[e,t] = (0,
    S.useState)(`profile`)
      , [n,r] = (0,
    S.useState)(!1)
      , i = (0,
    S.useRef)(null);
    return (0,
    S.useEffect)( () => {
        let e = localStorage.getItem(`active-tab`);
        e && t(e)
    }
    , []),
    (0,
    S.useEffect)( () => {
        localStorage.setItem(`active-tab`, e),
        window.scrollTo({
            top: 0,
            behavior: `instant`
        })
    }
    , [e]),
    (0,
    F.jsxs)(`div`, {
        className: `min-h-screen selection:bg-[var(--theme-accent)] selection:text-white antialiased relative transition-colors`,
        children: [(0,
        F.jsx)(Hg, {
            spinDuration: 2,
            hideDefaultCursor: !0,
            parallaxOn: !0
        }), (0,
        F.jsx)(Vg, {
            activeTab: e,
            setActiveTab: t,
            isDockVisible: n,
            setIsDockVisible: r
        }), (0,
        F.jsx)(Rg, {
            className: `fixed inset-0 -z-10`
        }), (0,
        F.jsxs)(`main`, {
            className: `flex flex-col relative transition-all duration-500`,
            children: [(0,
            F.jsx)(fe, {
                activeTab: e
            }), (0,
            F.jsx)(`div`, {
                ref: i,
                className: `px-5 pt-[95px] lg:pt-[110px] pb-24 lg:pb-24`,
                style: {
                    WebkitOverflowScrolling: `touch`
                },
                children: (0,
                F.jsx)(`div`, {
                    className: `max-w-[1600px] w-full mx-auto`,
                    children: (0,
                    F.jsx)(Ee, {
                        mode: `wait`,
                        children: (0,
                        F.jsx)(J.div, {
                            initial: {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: -10
                            },
                            transition: {
                                duration: .25,
                                ease: `easeOut`
                            },
                            className: `w-full`,
                            children: ( () => {
                                switch (e) {
                                case `profile`:
                                    return (0,
                                    F.jsx)(uu, {
                                        onExploreProjects: () => t(`projects`),
                                        isDockVisible: n
                                    });
                                case `projects`:
                                    return (0,
                                    F.jsx)(Eh, {});
                                case `experience`:
                                    return (0,
                                    F.jsx)(Oh, {});
                                case `contact`:
                                    return (0,
                                    F.jsx)(Mh, {});
                                default:
                                    return (0,
                                    F.jsx)(uu, {})
                                }
                            }
                            )()
                        }, e)
                    })
                })
            })]
        })]
    })
}
ue.createRoot(document.getElementById(`root`)).render((0,
F.jsx)(S.StrictMode, {
    children: (0,
    F.jsx)(t_, {})
}));
