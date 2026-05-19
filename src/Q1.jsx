import anh_meo from './assets/anh_meo.jpg';

const titleWelcome = ["Hello", "Welcome", "React App"];
function randomTitle(){
   const radomIndex = Math.floor(Math.random() * titleWelcome.length);
   return titleWelcome[radomIndex]                 //chon ngau nhien
}

function Q1(){

   const name = "duy";
   const age = new Date().getFullYear() - 2006;          //tinh tuoi hien tai
   const major = "Sotfware_Information";
   const hobby = ["game", "chess", "book"];
   return(
      <>
      <div className="title">
      <h1>{randomTitle()}</h1>
      <h3>Welcome React</h3>
      </div>
      <div className="background">
      <h1>This is my JSX</h1>
      
      
      <h3>your name: {name}</h3>
      <h3>age: {age}</h3>
      <h3>major: {major}</h3>
      <h3>(online) or (offline) </h3>
      <h3>My hobbies: 
         {hobby.map((item, index) => (                      //gan item la game chess book va index la 1 2 3
          <li key={index}>{item}</li>
        ))}
        </h3>

        <img className="pic" src={anh_meo} alt="anh_meo" />
        <div className="all">
        <div className="btnfl">follow</div>
        <div className="btnufl">Unfollow</div>
        </div>
      </div>

      
      </>
   );
    
}
export default Q1