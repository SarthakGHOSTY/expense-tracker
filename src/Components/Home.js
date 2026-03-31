import { useEffect } from "react";

function Home(props){

    // console.log(props,'fromHome');


    // useEffect(()=>{
    //     console.log("Home Component Created");

    //     return ()=>{
    //         console.log("Home Component Removed");
    //     }
    // },[])
    return(
        <div>
            Home Component {props.name}
        </div>
    )
}

export default Home;