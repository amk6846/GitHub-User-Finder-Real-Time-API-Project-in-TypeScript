// Starting backend code for github management
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// get elements values
let formData = document.querySelector("#form-Data");
let username = document.querySelector("#search");
let MainContainer = document.querySelector("#main_container");
function myCustomFetcher(url, options) {
    return __awaiter(this, void 0, void 0, function* () {
        const Response = yield fetch(url, options);
        if (!Response.ok) {
            throw new Error(`Network Response was not ok`);
        }
        const data = yield Response.json();
        console.log(data);
        return data;
    });
}
let ShowResultUI = (SingleUser) => {
    let { avatar_url, login, url } = SingleUser;
    MainContainer.insertAdjacentHTML("beforeend", `
<div class="gallery">
    <div class="card">
    
        <div class="topimage">
            <img src="${avatar_url}" alt="${login}" />
        </div>
        <h2>${login} <h2/>
        <hr />

        <div class="down">
            <img src="${avatar_url}" alt="${login}" class="avatar-small"/>
            <a href="${url}" class="github-link">Github</a>
        </div>

    </div>
</div>

    `);
};
function FetchUserData(url) {
    myCustomFetcher(url, {}).then((UserInfo) => {
        for (const SingleUser of UserInfo) {
            ShowResultUI(SingleUser);
            console.log("Login" + SingleUser.login);
        }
    });
}
FetchUserData("https://api.github.com/users");
formData.addEventListener('submit', (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    try {
        let url = "https://api.github.com/users";
        const SearchTerm = username.value.toLowerCase();
        const allUserInfo = yield myCustomFetcher(url, {});
        const MatchingUser = allUserInfo.filter((user) => {
            return user.login.toLowerCase().includes(SearchTerm);
        });
        MainContainer.innerHTML = "";
        if (MatchingUser.length === 0) {
            MainContainer.insertAdjacentHTML("beforeend", `
            <div class="Mesg">
            <p>No matching users Found...</p>
            </div>
            `);
        }
        else {
            for (const SingleUser of MatchingUser) {
                ShowResultUI(SingleUser);
            }
        }
    }
    catch (error) {
        throw new Error("Error white searching...");
    }
}));
export {};
//# sourceMappingURL=index.js.map