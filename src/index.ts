// Starting backend code for github management

// get elements values
let formData = document.querySelector("#form-Data") as HTMLFormElement;
let username = document.querySelector("#search") as HTMLInputElement;
let MainContainer = document.querySelector("#main_container") as HTMLElement;

// console.log(InputVal)

interface UserData {
  id: number;
  login: string;
  avatar_url: string;
  location: string;
  url: string;
}

async function myCustomFetcher<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const Response = await fetch(url, options);

  if (!Response.ok) {
    throw new Error(`Network Response was not ok`);
  }

  const data = await Response.json();
  console.log(data);
  return data;
}

let ShowResultUI = (SingleUser: UserData) => {
  let { avatar_url, login, url } = SingleUser;
  MainContainer.insertAdjacentHTML(
    "beforeend",
`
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

    `
  );
};

function FetchUserData(url: string) {
  myCustomFetcher<UserData[]>(url, {}).then((UserInfo: UserData[]) => {
    for (const SingleUser of UserInfo) {
      ShowResultUI(SingleUser);
      console.log("Login" + SingleUser.login);
    }
  });
}

FetchUserData("https://api.github.com/users");

formData.addEventListener('submit', async(e) => {

    e.preventDefault();

    try {
        let url = "https://api.github.com/users"

        const SearchTerm = username.value.toLowerCase();
        const allUserInfo = await myCustomFetcher<UserData[]>(url,{})

        const MatchingUser = allUserInfo.filter((user)=>{
            return user.login.toLowerCase().includes(SearchTerm)

        })
        MainContainer.innerHTML = "";

        if(MatchingUser.length === 0){
            MainContainer.insertAdjacentHTML(
            "beforeend",
            `
            <div class="Mesg">
            <p>No matching users Found...</p>
            </div>
            `
            )
        }else
        {
            for(const SingleUser of MatchingUser){
                ShowResultUI(SingleUser)
            }
        }
        
    } catch (error) {
        throw new Error("Error white searching...");
    }

})