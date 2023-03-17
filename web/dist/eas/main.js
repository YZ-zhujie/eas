(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ "/7iW":
/*!*************************************!*\
  !*** ./src/service/user.service.ts ***!
  \*************************************/
/*! exports provided: UserService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UserService", function() { return UserService; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ "qCKp");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ "kU1M");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "tyNb");







class UserService {
    constructor(httpClient, router) {
        this.httpClient = httpClient;
        this.router = router;
        this.baseUrl = 'user';
        /**
         * buffer 设置为 1
         * 只保留最新的登录用户
         */
        this.currentLoginUser$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["ReplaySubject"](1);
        /**
         * 是否默认密码观察者
         */
        this.defaultPassword$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["ReplaySubject"](1);
        /**
         * 登录成功后触发的回调函数
         */
        this.loginTriggerCallbacks = new Array();
        /**
         * 用户注销时触发的回调函数
         * 一般用于清除缓存
         */
        this.logoutTriggerCallbacks = new Array();
        this.initCurrentLoginUser().subscribe();
    }
    /**
     * 获取当前登录用户
     */
    getCurrentLoginUser$() {
        return this.currentLoginUser$;
    }
    /**
     * 请求当前登录用户
     */
    initCurrentLoginUser(callback) {
        return new rxjs__WEBPACK_IMPORTED_MODULE_2__["Observable"](subscriber => {
            this.httpClient.get(`${this.baseUrl}/currentLoginUser`)
                .subscribe((user) => {
                this.triggerLoginCallbacks();
                this.setCurrentLoginUser(user);
            }, () => {
                if (callback) {
                    callback();
                }
                try {
                    return;
                    this.router.navigateByUrl('/login').then();
                }
                catch (e) {
                    console.error('在跳转路由时发生错误', '/login');
                }
            }, () => {
                if (callback) {
                    callback();
                }
            });
        });
    }
    /**
     * 登录用户
     */
    login(user) {
        // 新建Headers，并添加认证信息
        let headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HttpHeaders"]();
        // 添加 content-type
        headers = headers.append('Content-Type', 'application/x-www-form-urlencoded');
        // 添加认证信息
        headers = headers.append('Authorization', 'Basic ' + btoa(user.username + ':' + encodeURIComponent(user.password)));
        // 发起get请求并返回
        return this.httpClient.get(`${this.baseUrl}/login`, { headers })
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["tap"])(data => {
            console.log('登录返回结果', data);
            this.setCurrentLoginUser(data);
        }));
    }
    /**
     * 注销用户
     */
    logout() {
        return this.httpClient.get(`${this.baseUrl}/logout`).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(() => {
            this.triggerLogoutCallbacks();
            this.setCurrentLoginUser(null);
        }));
    }
    /**
     * 设置当前登录用户
     * @param user 登录用户
     */
    setCurrentLoginUser(user) {
        this.currentLoginUser = user;
        // @ts-ignore
        this.currentLoginUser$.next(user);
    }
    /**
     * 调用登录成功后的回调函数
     */
    triggerLoginCallbacks() {
        this.loginTriggerCallbacks.forEach(callback => {
            if (callback) {
                callback();
            }
        });
    }
    /**
     * 调用注销后的回调函数
     */
    triggerLogoutCallbacks() {
        this.logoutTriggerCallbacks.forEach(callback => {
            if (callback) {
                callback();
            }
        });
    }
}
UserService.ɵfac = function UserService_Factory(t) { return new (t || UserService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HttpClient"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"])); };
UserService.ɵprov = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({ token: UserService, factory: UserService.ɵfac, providedIn: 'root' });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](UserService, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"],
        args: [{
                providedIn: 'root'
            }]
    }], function () { return [{ type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HttpClient"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"] }]; }, null); })();


/***/ }),

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/jincheng/aaa/eas/web/src/main.ts */"zUnb");


/***/ }),

/***/ "1Jyr":
/*!******************************************!*\
  !*** ./src/app/part/menu/menu.module.ts ***!
  \******************************************/
/*! exports provided: MenuModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MenuModule", function() { return MenuModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _menu_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.component */ "Tev4");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "tyNb");





class MenuModule {
}
MenuModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: MenuModule });
MenuModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function MenuModule_Factory(t) { return new (t || MenuModule)(); }, imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
            _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](MenuModule, { declarations: [_menu_component__WEBPACK_IMPORTED_MODULE_2__["MenuComponent"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
        _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"]], exports: [_menu_component__WEBPACK_IMPORTED_MODULE_2__["MenuComponent"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](MenuModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                declarations: [_menu_component__WEBPACK_IMPORTED_MODULE_2__["MenuComponent"]],
                imports: [
                    _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                    _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"]
                ],
                exports: [_menu_component__WEBPACK_IMPORTED_MODULE_2__["MenuComponent"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "AytR":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: true,
    color: '#007BFF',
    title: '教务管理系统',
    style: 'record',
    // frontWebSiteUrl: 'http://192.168.0.243:8006',
    // defaultPassword: 'hebut',
    size: 5
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "E66a":
/*!*************************************************!*\
  !*** ./src/app/part/header/header.component.ts ***!
  \*************************************************/
/*! exports provided: HeaderComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeaderComponent", function() { return HeaderComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/environments/environment */ "AytR");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _service_user_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../service/user.service */ "/7iW");





class HeaderComponent {
    constructor(router, userService) {
        this.router = router;
        this.userService = userService;
        this.environment = src_environments_environment__WEBPACK_IMPORTED_MODULE_1__["environment"];
    }
    ngOnInit() {
        this.subscription = this.userService.getCurrentLoginUser$()
            .subscribe(user => {
            this.currentUser = user;
            console.log(user);
        });
    }
    onLogout() {
        /**
         * complete 时跳转
         */
        this.userService.logout()
            .subscribe(() => {
        }, (error) => {
            console.error('error', error);
        }, () => {
            this.router.navigateByUrl('login').then();
        });
    }
}
HeaderComponent.ɵfac = function HeaderComponent_Factory(t) { return new (t || HeaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_service_user_service__WEBPACK_IMPORTED_MODULE_3__["UserService"])); };
HeaderComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: HeaderComponent, selectors: [["app-header"]], decls: 16, vars: 4, consts: [[1, "navbar", "navbar-expand-lg", "navbar-dark", "shadow", "header"], ["href", "javascript:void(0);", 1, "navbar-brand", "pl-5"], [1, "collapse", "navbar-collapse"], [1, "navbar-nav", "ml-auto", "mt-2", "mt-lg-0"], [1, "nav-item", "active"], ["routerLink", "/personal", 1, "nav-link", "small"], [1, "font-weight-light"], [1, "fas", "fa-user-circle"], ["href", "javascript:void(0);", 1, "nav-link", 3, "click"], [1, "fas", "fa-sign-out-alt"], [1, "color-line"]], template: function HeaderComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "nav", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "a", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "li", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "a", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "span", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "\u6B22\u8FCE\u60A8 ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "i", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "a", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HeaderComponent_Template_a_click_12_listener() { return ctx.onLogout(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](13, "i", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " \u9000\u51FA\u767B\u5F55 ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](15, "div", 10);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("background-color", ctx.environment.color);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.environment.title, " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.currentUser == null ? null : ctx.currentUser.username, " ");
    } }, styles: [".header[_ngcontent-%COMP%] {\n  height: 4rem;\n}\n\n.color-line[_ngcontent-%COMP%] {\n  height: 0.6rem;\n  background-size: 100% 6px;\n  background: #f7f9fa linear-gradient(to right, #ffb606, #e67e22, #e74c3c, #9b59b6, #34495e) no-repeat 50% 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImhlYWRlci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsWUFBWTtBQUNkOztBQUVBO0VBQ0UsY0FBYztFQUNkLHlCQUF5QjtFQUN6Qiw2R0FBNkc7QUFDL0ciLCJmaWxlIjoiaGVhZGVyLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuaGVhZGVyIHtcbiAgaGVpZ2h0OiA0cmVtO1xufVxuXG4uY29sb3ItbGluZSB7XG4gIGhlaWdodDogMC42cmVtO1xuICBiYWNrZ3JvdW5kLXNpemU6IDEwMCUgNnB4O1xuICBiYWNrZ3JvdW5kOiAjZjdmOWZhIGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgI2ZmYjYwNiwgI2U2N2UyMiwgI2U3NGMzYywgIzliNTliNiwgIzM0NDk1ZSkgbm8tcmVwZWF0IDUwJSAxMDAlO1xufVxuIl19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](HeaderComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-header',
                templateUrl: './header.component.html',
                styleUrls: ['./header.component.css']
            }]
    }], function () { return [{ type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }, { type: _service_user_service__WEBPACK_IMPORTED_MODULE_3__["UserService"] }]; }, null); })();


/***/ }),

/***/ "JWh/":
/*!**********************************************!*\
  !*** ./src/app/part/header/header.module.ts ***!
  \**********************************************/
/*! exports provided: HeaderModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeaderModule", function() { return HeaderModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _header_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./header.component */ "E66a");




class HeaderModule {
}
HeaderModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: HeaderModule });
HeaderModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function HeaderModule_Factory(t) { return new (t || HeaderModule)(); }, imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](HeaderModule, { declarations: [_header_component__WEBPACK_IMPORTED_MODULE_2__["HeaderComponent"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"]], exports: [_header_component__WEBPACK_IMPORTED_MODULE_2__["HeaderComponent"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](HeaderModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                declarations: [_header_component__WEBPACK_IMPORTED_MODULE_2__["HeaderComponent"]],
                imports: [
                    _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"]
                ],
                exports: [
                    _header_component__WEBPACK_IMPORTED_MODULE_2__["HeaderComponent"]
                ]
            }]
    }], null, null); })();


/***/ }),

/***/ "Jha4":
/*!*****************************!*\
  !*** ./src/api/user.api.ts ***!
  \*****************************/
/*! exports provided: UserApi */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UserApi", function() { return UserApi; });
/* harmony import */ var _yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @yunzhi/ng-mock-api */ "sMnS");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ "qCKp");
/* harmony import */ var _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../entity/enum/role-type */ "uEjK");




class UserApi {
    constructor() {
        this.baseUrl = 'user';
        this.sessionKey = 'currentLoginUser';
    }
    /**
     * 清除当前登录用户
     */
    clearCurrentLoginUser() {
        localStorage.removeItem(this.sessionKey);
    }
    /**
     * 获取当前登录用户
     */
    getCurrentLoginUser() {
        const userJsonString = localStorage.getItem(this.sessionKey);
        if (userJsonString === null) {
            return null;
        }
        return JSON.parse(userJsonString);
    }
    getInjectors() {
        return [
            {
                url: this.baseUrl + '/login',
                method: 'GET',
                description: '登录',
                result: (urlMatches, options) => {
                    const auth = options.headers.get('Authorization');
                    if (auth === null) {
                        throw Error('auth is null, please check header Authorization');
                        return;
                    }
                    const auths = atob(auth.substr(6)).split(':');
                    const username = auths[0];
                    const password = auths[1];
                    if (password === 'yunzhi') {
                        const user = {
                            id: Object(_yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__["randomNumber"])(),
                            name: Object(_yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__["randomString"])('name'),
                            email: Object(_yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__["randomString"])('yunzhi@'),
                        };
                        if (username === '13900000000') {
                            user.identity = _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_3__["RoleType"].manager.value;
                        }
                        if (username === '13900001111') {
                            user.identity = _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_3__["RoleType"].teacher.value;
                        }
                        if (username === '13900002222') {
                            user.identity = _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_3__["RoleType"].student.value;
                        }
                        // 设置user基本信息
                        user.name = Object(_yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__["randomString"])('姓名');
                        user.username = Object(_yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_0__["randomNumber"])().toString();
                        this.setCurrentLoginUser(user);
                        return user;
                    }
                    else {
                        return new rxjs__WEBPACK_IMPORTED_MODULE_2__["Observable"](subscriber => {
                            subscriber.error(new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HttpErrorResponse"]({ status: 401 }));
                            subscriber.complete();
                        });
                    }
                }
            },
            {
                method: 'GET',
                url: this.baseUrl + '/currentLoginUser',
                description: '获取当前登录用户',
                result: () => {
                    return this.getCurrentLoginUser();
                }
            },
        ];
    }
    /**
     * 设置当前登录用户
     * @param user 用户
     */
    setCurrentLoginUser(user) {
        localStorage.setItem(this.sessionKey, JSON.stringify(user));
    }
}


/***/ }),

/***/ "Sy1n":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _service_user_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../service/user.service */ "/7iW");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");




class AppComponent {
    constructor(userService, router) {
        this.userService = userService;
        this.router = router;
        this.title = 'eas';
    }
    ngOnInit() {
        if (!this.router.url.startsWith(`/login`)) {
            this.userService.initCurrentLoginUser().subscribe();
        }
    }
}
AppComponent.ɵfac = function AppComponent_Factory(t) { return new (t || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_service_user_service__WEBPACK_IMPORTED_MODULE_1__["UserService"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"])); };
AppComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: AppComponent, selectors: [["app-root"]], decls: 2, vars: 0, consts: [["name", "auth"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "router-outlet", 0);
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterOutlet"]], styles: ["#loading-yz-bar[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  z-index: 10000;\n}\n\n#loading-yz-bar[_ngcontent-%COMP%]   .loading-main[_ngcontent-%COMP%] {\n  width: 256px;\n  height: 100px;\n  background-color: #0a0a0a;\n  margin: 0 auto;\n  opacity: 0.5;\n}\n\n#loading-yz-bar[_ngcontent-%COMP%]   .loading-main[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: bold;\n}\n\n.loading[_ngcontent-%COMP%] {\n  display: table;\n  width: 100%;\n  height: 100vh;\n  text-align: center;\n  position: fixed;\n  z-index: 10000;\n  top: 0px;\n}\n\n.img[_ngcontent-%COMP%] {\n  background-size: cover;\n\n  \n}\n\n.loading[_ngcontent-%COMP%]   .table-cell[_ngcontent-%COMP%] {\n  display: table-cell;\n  vertical-align: middle;\n}\n\n.loading[_ngcontent-%COMP%]   .table-cell[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: #ffffff;\n  margin-top: 2em;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFwcC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0Usa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGFBQWE7RUFDYix5QkFBeUI7RUFDekIsY0FBYztFQUNkLFlBQVk7QUFDZDs7QUFFQTtFQUNFLFlBQVk7RUFDWixpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSxjQUFjO0VBQ2QsV0FBVztFQUNYLGFBQWE7RUFDYixrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLGNBQWM7RUFDZCxRQUFRO0FBQ1Y7O0FBRUE7RUFDRSxzQkFBc0I7O0VBRXRCLGdFQUFnRTtBQUNsRTs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixzQkFBc0I7QUFDeEI7O0FBRUE7RUFDRSxjQUFjO0VBQ2QsZUFBZTtBQUNqQiIsImZpbGUiOiJhcHAuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIiNsb2FkaW5nLXl6LWJhciB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgd2lkdGg6IDEwMCU7XG4gIHotaW5kZXg6IDEwMDAwO1xufVxuXG4jbG9hZGluZy15ei1iYXIgLmxvYWRpbmctbWFpbiB7XG4gIHdpZHRoOiAyNTZweDtcbiAgaGVpZ2h0OiAxMDBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzBhMGEwYTtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIG9wYWNpdHk6IDAuNTtcbn1cblxuI2xvYWRpbmcteXotYmFyIC5sb2FkaW5nLW1haW4gcCB7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5sb2FkaW5nIHtcbiAgZGlzcGxheTogdGFibGU7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMHZoO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgei1pbmRleDogMTAwMDA7XG4gIHRvcDogMHB4O1xufVxuXG4uaW1nIHtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcblxuICAvKmJhY2tncm91bmQtaW1hZ2U6IHVybChcIn5zcmMvYXNzZXRzL2ltYWdlcy9sb2FkaW5nLWJhcnMuc3ZnXCIpOyovXG59XG5cbi5sb2FkaW5nIC50YWJsZS1jZWxsIHtcbiAgZGlzcGxheTogdGFibGUtY2VsbDtcbiAgdmVydGljYWwtYWxpZ246IG1pZGRsZTtcbn1cblxuLmxvYWRpbmcgLnRhYmxlLWNlbGwgaDEge1xuICBjb2xvcjogI2ZmZmZmZjtcbiAgbWFyZ2luLXRvcDogMmVtO1xufVxuIl19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-root',
                templateUrl: './app.component.html',
                styleUrls: ['./app.component.css']
            }]
    }], function () { return [{ type: _service_user_service__WEBPACK_IMPORTED_MODULE_1__["UserService"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }]; }, null); })();


/***/ }),

/***/ "Tev4":
/*!*********************************************!*\
  !*** ./src/app/part/menu/menu.component.ts ***!
  \*********************************************/
/*! exports provided: MenuComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MenuComponent", function() { return MenuComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../common/utils */ "t06s");
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ "AytR");
/* harmony import */ var src_conf_menu_config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/conf/menu.config */ "wS+b");
/* harmony import */ var _service_user_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../service/user.service */ "/7iW");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ "ofXK");








function MenuComponent_li_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "li", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "a", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "i", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} if (rf & 2) {
    const menu_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", menu_r1.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("background-color", ctx_r0.getBackgroundColor(menu_r1))("color", ctx_r0.getTextColor(menu_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("className", "icon " + menu_r1.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](menu_r1.name);
} }
class MenuComponent {
    constructor(userService, router) {
        this.userService = userService;
        this.router = router;
        this.menus = new Array();
        this.environment = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__["environment"];
    }
    ngOnInit() {
        this.menus = [];
        this.subscription = this.userService.getCurrentLoginUser$().subscribe((user) => {
            this.menus = [];
            if (user) {
                src_conf_menu_config__WEBPACK_IMPORTED_MODULE_3__["menus"].forEach(menu => {
                    if (menu.roles.indexOf(user.identity) >= 0) {
                        this.menus.push(menu);
                    }
                });
            }
        });
    }
    /**
     * 判断当前菜单是否激活
     * @param menu 菜单
     */
    active(menu) {
        // 截取/的位置
        const start = this.router.url.indexOf('/');
        const end = this.router.url.indexOf('/', start + 1);
        // 定义主路由
        let mainRoute;
        // 根据是否有第2个/选择截取方式
        if (end !== -1) {
            mainRoute = this.router.url.substring(start + 1, end);
        }
        else {
            mainRoute = this.router.url.substring(start + 1, this.router.url.length);
        }
        // 判断当前路由是否激活
        return mainRoute === menu.url;
    }
    getBackgroundColor(menu) {
        if (this.active(menu)) {
            return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__["environment"].color;
        }
        return;
    }
    getTextColor(menu) {
        if (this.active(menu)) {
            return 'white';
        }
        return;
    }
    OnDestroy() {
        if (Object(_common_utils__WEBPACK_IMPORTED_MODULE_1__["isNotNullOrUndefined"])(this.subscription)) {
            /** 取消订阅 */
            this.subscription.unsubscribe();
        }
    }
}
MenuComponent.ɵfac = function MenuComponent_Factory(t) { return new (t || MenuComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_service_user_service__WEBPACK_IMPORTED_MODULE_4__["UserService"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__["Router"])); };
MenuComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: MenuComponent, selectors: [["app-menu"]], decls: 2, vars: 1, consts: [[1, "menu"], ["class", "border-bottom", 4, "ngFor", "ngForOf"], [1, "border-bottom"], [3, "routerLink"], [1, "inner"], [3, "className"]], template: function MenuComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ul", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, MenuComponent_li_1_Template, 6, 7, "li", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.menus);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_6__["NgForOf"], _angular_router__WEBPACK_IMPORTED_MODULE_5__["RouterLinkWithHref"]], styles: [".menu[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  background-color: #F7F8FA;\n  height: calc(100vh - 78px);\n  overflow-y: auto;\n}\n\n.inner[_ngcontent-%COMP%] {\n  padding: 0 35px 0 35px;\n  line-height: 50px;\n  height: 50px;\n}\n\n.icon[_ngcontent-%COMP%] {\n  margin-right: 17px;\n  margin-top: 17px;\n  width: 16px;\n  height: 16px;\n}\n\nli[_ngcontent-%COMP%] {\n  list-style: none;\n}\n\na[_ngcontent-%COMP%] {\n  color: black;\n  text-decoration: none;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1lbnUuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFNBQVM7RUFDVCxVQUFVO0VBQ1YseUJBQXlCO0VBQ3pCLDBCQUEwQjtFQUMxQixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxzQkFBc0I7RUFDdEIsaUJBQWlCO0VBQ2pCLFlBQVk7QUFDZDs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixnQkFBZ0I7RUFDaEIsV0FBVztFQUNYLFlBQVk7QUFDZDs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFlBQVk7RUFDWixxQkFBcUI7QUFDdkIiLCJmaWxlIjoibWVudS5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLm1lbnUge1xuICBtYXJnaW46IDA7XG4gIHBhZGRpbmc6IDA7XG4gIGJhY2tncm91bmQtY29sb3I6ICNGN0Y4RkE7XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDc4cHgpO1xuICBvdmVyZmxvdy15OiBhdXRvO1xufVxuXG4uaW5uZXIge1xuICBwYWRkaW5nOiAwIDM1cHggMCAzNXB4O1xuICBsaW5lLWhlaWdodDogNTBweDtcbiAgaGVpZ2h0OiA1MHB4O1xufVxuXG4uaWNvbiB7XG4gIG1hcmdpbi1yaWdodDogMTdweDtcbiAgbWFyZ2luLXRvcDogMTdweDtcbiAgd2lkdGg6IDE2cHg7XG4gIGhlaWdodDogMTZweDtcbn1cblxubGkge1xuICBsaXN0LXN0eWxlOiBub25lO1xufVxuXG5hIHtcbiAgY29sb3I6IGJsYWNrO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG4iXX0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](MenuComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-menu',
                templateUrl: './menu.component.html',
                styleUrls: ['./menu.component.css']
            }]
    }], function () { return [{ type: _service_user_service__WEBPACK_IMPORTED_MODULE_4__["UserService"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__["Router"] }]; }, null); })();


/***/ }),

/***/ "WEjH":
/*!************************************!*\
  !*** ./src/api/api.demo.module.ts ***!
  \************************************/
/*! exports provided: ApiDemoModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ApiDemoModule", function() { return ApiDemoModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var _yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @yunzhi/ng-mock-api */ "sMnS");
/* harmony import */ var _user_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./user.api */ "Jha4");





/**
 * 用于脱离后台跑demo
 */
class ApiDemoModule {
}
ApiDemoModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: ApiDemoModule });
ApiDemoModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function ApiDemoModule_Factory(t) { return new (t || ApiDemoModule)(); }, providers: [
        {
            provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HTTP_INTERCEPTORS"], multi: true, useClass: _yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_2__["MockApiInterceptor"].forRoot([
                _user_api__WEBPACK_IMPORTED_MODULE_3__["UserApi"],
            ])
        }
    ] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ApiDemoModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                providers: [
                    {
                        provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HTTP_INTERCEPTORS"], multi: true, useClass: _yunzhi_ng_mock_api__WEBPACK_IMPORTED_MODULE_2__["MockApiInterceptor"].forRoot([
                            _user_api__WEBPACK_IMPORTED_MODULE_3__["UserApi"],
                        ])
                    }
                ]
            }]
    }], null, null); })();


/***/ }),

/***/ "YRNj":
/*!**********************************************!*\
  !*** ./src/app/part/layout/layout.module.ts ***!
  \**********************************************/
/*! exports provided: LayoutModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LayoutModule", function() { return LayoutModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _layout_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layout.component */ "gx//");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _header_header_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../header/header.module */ "JWh/");
/* harmony import */ var _menu_menu_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../menu/menu.module */ "1Jyr");







class LayoutModule {
}
LayoutModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: LayoutModule });
LayoutModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function LayoutModule_Factory(t) { return new (t || LayoutModule)(); }, imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
            _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"],
            _header_header_module__WEBPACK_IMPORTED_MODULE_4__["HeaderModule"],
            _menu_menu_module__WEBPACK_IMPORTED_MODULE_5__["MenuModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](LayoutModule, { declarations: [_layout_component__WEBPACK_IMPORTED_MODULE_2__["LayoutComponent"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
        _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"],
        _header_header_module__WEBPACK_IMPORTED_MODULE_4__["HeaderModule"],
        _menu_menu_module__WEBPACK_IMPORTED_MODULE_5__["MenuModule"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](LayoutModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                declarations: [_layout_component__WEBPACK_IMPORTED_MODULE_2__["LayoutComponent"]],
                imports: [
                    _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                    _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"],
                    _header_header_module__WEBPACK_IMPORTED_MODULE_4__["HeaderModule"],
                    _menu_menu_module__WEBPACK_IMPORTED_MODULE_5__["MenuModule"]
                ]
            }]
    }], null, null); })();


/***/ }),

/***/ "ZAI4":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app-routing.module */ "vY5A");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.component */ "Sy1n");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var _api_api_demo_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../api/api.demo.module */ "WEjH");
/* harmony import */ var _part_layout_layout_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./part/layout/layout.module */ "YRNj");
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/platform-browser/animations */ "R1ws");









class AppModule {
}
AppModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: AppModule, bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"]] });
AppModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function AppModule_Factory(t) { return new (t || AppModule)(); }, providers: [], imports: [[
            // Demo环境使用ApiDemoModule
            _api_api_demo_module__WEBPACK_IMPORTED_MODULE_5__["ApiDemoModule"],
            _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClientModule"],
            _part_layout_layout_module__WEBPACK_IMPORTED_MODULE_6__["LayoutModule"],
            _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_7__["BrowserAnimationsModule"],
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](AppModule, { declarations: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"]], imports: [
        // Demo环境使用ApiDemoModule
        _api_api_demo_module__WEBPACK_IMPORTED_MODULE_5__["ApiDemoModule"],
        _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"],
        _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
        _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClientModule"],
        _part_layout_layout_module__WEBPACK_IMPORTED_MODULE_6__["LayoutModule"],
        _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_7__["BrowserAnimationsModule"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](AppModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                declarations: [
                    _app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"],
                ],
                imports: [
                    // Demo环境使用ApiDemoModule
                    _api_api_demo_module__WEBPACK_IMPORTED_MODULE_5__["ApiDemoModule"],
                    _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"],
                    _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
                    _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClientModule"],
                    _part_layout_layout_module__WEBPACK_IMPORTED_MODULE_6__["LayoutModule"],
                    _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_7__["BrowserAnimationsModule"],
                ],
                providers: [],
                bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "gx//":
/*!*************************************************!*\
  !*** ./src/app/part/layout/layout.component.ts ***!
  \*************************************************/
/*! exports provided: LayoutComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LayoutComponent", function() { return LayoutComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _service_user_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../service/user.service */ "/7iW");
/* harmony import */ var _header_header_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../header/header.component */ "E66a");
/* harmony import */ var _menu_menu_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../menu/menu.component */ "Tev4");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "tyNb");






class LayoutComponent {
    constructor(userService) {
        this.userService = userService;
        /**
         * 当前是否为默认密码
         */
        this.default = false;
    }
    ngOnInit() {
        /**
         * 验证当前用户是否为默认密码
         */
        this.userService.defaultPassword$.subscribe((value) => {
            this.default = value;
        });
    }
}
LayoutComponent.ɵfac = function LayoutComponent_Factory(t) { return new (t || LayoutComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_service_user_service__WEBPACK_IMPORTED_MODULE_1__["UserService"])); };
LayoutComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: LayoutComponent, selectors: [["app-layout"]], decls: 10, vars: 0, consts: [[1, "container-fluid"], [1, "row", "header"], [1, "col-md-12", "p-0"], [1, "row"], [1, "menu", "border-right"], [1, "content", "col"], [1, "ml-4", "mr-4"]], template: function LayoutComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "app-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } }, directives: [_header_header_component__WEBPACK_IMPORTED_MODULE_2__["HeaderComponent"], _menu_menu_component__WEBPACK_IMPORTED_MODULE_3__["MenuComponent"], _angular_router__WEBPACK_IMPORTED_MODULE_4__["RouterOutlet"]], styles: ["\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJsYXlvdXQuY29tcG9uZW50LmNzcyJ9 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](LayoutComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-layout',
                templateUrl: './layout.component.html',
                styleUrls: ['./layout.component.css']
            }]
    }], function () { return [{ type: _service_user_service__WEBPACK_IMPORTED_MODULE_1__["UserService"] }]; }, null); })();


/***/ }),

/***/ "t06s":
/*!*****************************!*\
  !*** ./src/common/utils.ts ***!
  \*****************************/
/*! exports provided: Utils, Random, Assert, getDefaultValueWhenUndefinedOrNull, stringToIntegerNumber, isNotNullOrUndefined, isDefined, shuffleArray, randomBoolean, randomNumber, randomString, dateStringToTimestamp, addDay, randomTimestamp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Utils", function() { return Utils; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Random", function() { return Random; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Assert", function() { return Assert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDefaultValueWhenUndefinedOrNull", function() { return getDefaultValueWhenUndefinedOrNull; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "stringToIntegerNumber", function() { return stringToIntegerNumber; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isNotNullOrUndefined", function() { return isNotNullOrUndefined; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isDefined", function() { return isDefined; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "shuffleArray", function() { return shuffleArray; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "randomBoolean", function() { return randomBoolean; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "randomNumber", function() { return randomNumber; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "randomString", function() { return randomString; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dateStringToTimestamp", function() { return dateStringToTimestamp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "addDay", function() { return addDay; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "randomTimestamp", function() { return randomTimestamp; });
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! sweetalert2 */ "PSD3");
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_0__);

/**
 * 公共工具类.
 */
class Utils {
    /**
     * 判断变量是否被定义
     * @param value 被定义true,否则false
     */
    static isNotNull(value) {
        return isNotNullOrUndefined(value);
    }
    /**
     * 将文件大小以B, KB等带有单位的字符串返回
     * @param size 文件大小
     */
    static fileSize(size) {
        const suffix = ['B', 'KB', 'MB', 'GB', 'TB'];
        let index = 0;
        while (size > 1024) {
            size = size / 1024;
            index++;
        }
        return Math.floor(size).toString() + suffix[index];
    }
    /**
     * 对字符串进行简单的加密
     * @param input 加密后的字符串
     */
    static hash(input) {
        let hash = 0;
        let i;
        let chr;
        for (i = 0; i < input.length; i++) {
            chr = input.charCodeAt(i);
            // tslint:disable-next-line:no-bitwise
            hash = ((hash << 5) - hash) + chr;
            // tslint:disable-next-line:no-bitwise
            hash |= 0; // Convert to 32bit integer
        }
        return hash;
    }
    /**
     * 转换为loading字样
     * @param target 目标字符串
     * @param suffix 后缀
     * @param length 长度
     * @example
     * '请稍候' => '请稍候.'
     * '请稍候.' => '请稍候..'
     * '请稍候..' => '请稍候...'
     * '请稍候...' => '请稍候'
     */
    static convertToLoadingFormat(target, suffix = '.', length = 3) {
        const strings = target.split(suffix);
        if (strings.length <= length) {
            target += '.';
        }
        else {
            target = strings[0];
        }
        return target;
    }
}
class Random {
    /**
     * 获取随机数据
     * @param width 位宽
     */
    static nextNumber(width = 32) {
        let range = 1;
        while (width > 0) {
            range = range * 2;
            width--;
        }
        return Math.floor(Math.random() * range);
    }
    /**
     * 获取随机字符串
     * @param prefix 返回字符串的前缀
     * @param length 字符串长度
     */
    static nextString(prefix = '', length = 4) {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const charactersLength = characters.length;
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return prefix + result;
    }
}
class Assert {
    /**
     * 断言是数组
     * @param args value 断言的值 message 出错提示
     */
    static isArray(...args) {
        const message = this.validateArgs(args);
        args.forEach((value, index) => {
            if (!Array.isArray(value)) {
                Assert.throwError(message);
                throw new Error(`${message}:${index}`);
            }
        });
    }
    /**
     * 断言被定义
     * undefined 异常
     * null 成功
     * other 成功
     * @param args 多参数
     */
    static isDefined(...args) {
        const message = this.validateArgs(args);
        args.forEach((value, index) => {
            if (!isDefined(value)) {
                throw new Error(`${message}:${index}`);
            }
        });
    }
    static isObject(...args) {
        const message = this.validateArgs(args);
        args.forEach(arg => {
            const type = typeof arg;
            const isObject = type === 'function' || type === 'object' && !!arg;
            if (!isObject) {
                throw new Error(message);
            }
        });
    }
    /**
     * 断言输入的值为字符串
     * @param args 字符串1，字符串2...提示信息
     */
    static isString(...args) {
        const message = this.validateArgs(args);
        args.forEach(value => {
            if (!(typeof value === 'string')) {
                Assert.throwError(message);
            }
        });
    }
    static notNull(...args) {
        const message = this.validateArgs(args);
        args.forEach(value => {
            if (!isNotNullOrUndefined(value)) {
                throw new Error(message);
            }
        });
    }
    /**
     * 校验参考并返回参数的最后一项做为message提示消息返回
     * @param args 多个参数
     */
    static validateArgs(args) {
        if (args.length < 2) {
            throw new Error('最少输入两个参数');
        }
        if (!(typeof args[args.length - 1] === 'string')) {
            throw new Error('最后一个参数必须为字符串');
        }
        const message = args.pop();
        return message;
    }
    static isUndefined(param) {
        if (typeof param !== 'undefined') {
            throw new Error('变量已定义');
        }
    }
    /**
     * 断言为null
     * null 成功
     * undefined 异常
     * other 异常
     * @param param 输入
     */
    static isNull(param) {
        if (typeof param === 'undefined' || param !== null) {
            throw new Error('变量非空');
        }
    }
    /**
     * 断言类型为number
     * @param args 多参数
     */
    static isNumber(...args) {
        const message = this.validateArgs(args);
        args.forEach(value => {
            if (!(typeof value === 'number')) {
                throw new Error(message);
            }
        });
    }
    static isNotNullOrUndefined(...args) {
        const message = this.validateArgs(args);
        args.forEach((value, index) => {
            if (!isNotNullOrUndefined(value)) {
                Assert.throwError(`${message}:${index}`);
            }
        });
    }
    /**
     * 断言为true值
     * @param args 多参数
     */
    static isTrue(...args) {
        const message = this.validateArgs(args);
        args.forEach((value, index) => {
            if (typeof value !== 'boolean' || !value) {
                throw new Error(`${message}:${index}`);
            }
        });
    }
    /**
     * 判断其它类型是否为合法的数字
     * @param args 多参数
     */
    static stringIsUndefinedOrNullOrCanBeParseToInt(...args) {
        const message = this.validateArgs(args);
        args.forEach((value, index) => {
            if (value !== undefined && value !== null) {
                if (Number.isNaN(Number.parseInt(value, 10))) {
                    this.throwError(`${message}:${index}`);
                }
            }
        });
    }
    /**
     * 显示异常
     * @param message 消息
     */
    static throwError(message) {
        sweetalert2__WEBPACK_IMPORTED_MODULE_0___default.a.fire({
            titleText: '发生了一个错误',
            text: message,
            icon: 'error',
            background: '#F7F8FA',
            allowOutsideClick: false,
            confirmButtonText: '确定',
            confirmButtonColor: '#007BFF',
            showCancelButton: false
        }).then();
        throw new Error(message);
    }
}
/**
 * 当值为undefined或null时返回默认值
 * @param value 传入值
 * @param defaultValue 默认值
 */
function getDefaultValueWhenUndefinedOrNull(value, defaultValue) {
    if (value === undefined || value === null) {
        return defaultValue;
    }
    return value;
}
/**
 * 将字符串传换为整型,是合法的整型，则返回整型；否则如果设置了默认值，则返回默认值；否则返回null.
 * @param value 字符串
 * @param defaultValue 默认值
 */
function stringToIntegerNumber(value, defaultValue) {
    const result = Number.parseInt(value, 10);
    if (!Number.isNaN(result)) {
        return result;
    }
    if (defaultValue !== undefined) {
        return defaultValue;
    }
    return null;
}
/**
 * 不为null同时也不为undefined
 * undefined -> false
 * null -> false
 * other -> true
 * @param value 值
 */
function isNotNullOrUndefined(value) {
    return value !== undefined && value !== null;
}
/**
 * 是否被定义
 * undefined -> false
 * other -> true
 * @param value 校验值
 */
function isDefined(value) {
    return value !== undefined;
}
/**
 * 数组乱序.
 */
const shuffleArray = (array) => {
    let m = array.length;
    while (m > 1) {
        const index = Math.floor(Math.random() * m--);
        [array[m], array[index]] = [array[index], array[m]];
    }
    return array;
};
const randomBoolean = () => {
    return randomNumber(10) % 2 === 0;
};
const randomNumber = (range = 100000) => {
    return Math.floor(Math.random() * range);
};
const randomString = (prefix = '', length = 4) => {
    return prefix + Math.random().toString(36).slice(-length);
};
/**
 * 将日期字符串转换为时间戳，
 * @param date 日期 2021-05-04
 * @param timezone 时区，默认为北京时间
 */
const dateStringToTimestamp = (date, timezone = 'GMT+8:00') => {
    date = date + ' ' + timezone;
    return Date.parse(date);
};
/**
 * 在原时间戳的基础上加入N天
 * @param timestamp 时间戳
 * @param day 天数
 */
const addDay = (timestamp, day = 1) => {
    return timestamp + day * 24 * 60 * 60 * 1000;
};
/**
 * 随机时间戳
 * @param day 随机生成的时间范围（天）
 * @param baseDate 生成时间范围基于某天
 * @sample
 * randomTimestamp(10, new Date(2020, 7, 12))
 * 返回：2020年7月12日前后10天的随机一天
 */
const randomTimestamp = (day = 7, baseDate = new Date()) => {
    const range = 1000 * 60 * 60 * 24 * day * 2;
    return baseDate.getTime() + randomNumber(range) - range / 2;
};


/***/ }),

/***/ "uEjK":
/*!**************************************!*\
  !*** ./src/entity/enum/role-type.ts ***!
  \**************************************/
/*! exports provided: RoleType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RoleType", function() { return RoleType; });
const RoleType = {
    manager: {
        value: 0,
        description: '管理员',
    },
    teacher: {
        value: 1,
        description: '老师',
    },
    student: {
        value: 2,
        description: '学生',
    },
};


/***/ }),

/***/ "vY5A":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _part_layout_layout_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./part/layout/layout.component */ "gx//");





const routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadChildren: () => Promise.all(/*! import() | auth-auth-module */[__webpack_require__.e("default~auth-auth-module~post-post-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("auth-auth-module")]).then(__webpack_require__.bind(null, /*! ./auth/auth.module */ "Yj9t")).then(m => m.AuthModule),
    },
    {
        path: '',
        component: _part_layout_layout_component__WEBPACK_IMPORTED_MODULE_2__["LayoutComponent"],
        children: [
            {
                path: 'dashboard',
                loadChildren: () => __webpack_require__.e(/*! import() | dashboard-dashboard-module */ "dashboard-dashboard-module").then(__webpack_require__.bind(null, /*! ./dashboard/dashboard.module */ "TDBs")).then(m => m.DashboardModule),
                data: {
                    title: '首页'
                }
            },
            {
                path: 'term',
                loadChildren: () => Promise.all(/*! import() | term-term-module */[__webpack_require__.e("default~auth-auth-module~post-post-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~post-post-module~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("common"), __webpack_require__.e("term-term-module")]).then(__webpack_require__.bind(null, /*! ./term/term.module */ "Czqv")).then(m => m.TermModule),
                data: {
                    title: '学期管理'
                }
            },
            {
                path: 'teacher',
                loadChildren: () => Promise.all(/*! import() | teacher-teacher-module */[__webpack_require__.e("default~auth-auth-module~post-post-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~post-post-module~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("teacher-teacher-module")]).then(__webpack_require__.bind(null, /*! ./teacher/teacher.module */ "4+hN")).then(m => m.TeacherModule),
                data: {
                    title: '教师管理'
                },
            },
            {
                path: 'post',
                loadChildren: () => Promise.all(/*! import() | post-post-module */[__webpack_require__.e("default~auth-auth-module~post-post-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~post-post-module~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("common"), __webpack_require__.e("post-post-module")]).then(__webpack_require__.bind(null, /*! ./post/post.module */ "WuFp")).then(m => m.PostModule),
                data: {
                    title: '岗位管理'
                }
            },
            {
                path: 'software-hardware',
                loadChildren: () => Promise.all(/*! import() | software-hardware-software-hardware-module */[__webpack_require__.e("default~post-post-module~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("default~software-hardware-software-hardware-module~teacher-teacher-module~term-term-module"), __webpack_require__.e("software-hardware-software-hardware-module")]).then(__webpack_require__.bind(null, /*! ./software-hardware/software-hardware.module */ "hfyN")).then(m => m.SoftwareHardwareModule),
                data: {
                    title: '软硬件管理'
                }
            },
        ]
    },
];
class AppRoutingModule {
}
AppRoutingModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: AppRoutingModule });
AppRoutingModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function AppRoutingModule_Factory(t) { return new (t || AppRoutingModule)(); }, imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](AppRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppRoutingModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)],
                exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "wS+b":
/*!*********************************!*\
  !*** ./src/conf/menu.config.ts ***!
  \*********************************/
/*! exports provided: menus */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "menus", function() { return menus; });
/* harmony import */ var _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../entity/enum/role-type */ "uEjK");

/**
 * 菜单配置
 */
const menus = [
    {
        name: '首页',
        url: 'dashboard',
        icon: 'fas fa-tachometer-alt',
        defaultShow: true,
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value, _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].teacher.value, _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].student.value]
    },
    {
        name: '个人中心',
        url: 'teacher-personal',
        icon: 'fas fa-user',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value, _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].teacher.value, _entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].student.value]
    },
    {
        name: '组织管理',
        url: 'organization',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '岗位管理',
        url: 'post',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '学期管理',
        url: 'term',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '排课管理',
        url: 'schedule',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '年级管理',
        url: 'grade',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '班级管理',
        url: 'clazz',
        icon: 'fas fa-university',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '教师管理',
        url: 'teacher',
        icon: 'fas fa-users',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '学生管理',
        url: 'student',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '教室管理',
        url: 'room',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '软硬件管理',
        url: 'software-hardware',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].manager.value]
    },
    {
        name: '实验课程',
        url: 'lab-course',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].teacher.value]
    },
    {
        name: '实验项目',
        url: 'lab-project',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].teacher.value]
    },
    {
        name: '实验报告',
        url: 'lab-paper',
        icon: 'fas fa-user-graduate',
        roles: [_entity_enum_role_type__WEBPACK_IMPORTED_MODULE_0__["RoleType"].student.value]
    }
];


/***/ }),

/***/ "zUnb":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ "AytR");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "ZAI4");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["platformBrowser"]().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(err => console.error(err));


/***/ }),

/***/ "zn8P":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "zn8P";

/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map