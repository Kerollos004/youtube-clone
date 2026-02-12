// import { useEffect, useState } from "react"
// import "./video.css"


// export default function Videos() {
//     const [data, setData] = useState([]);
//     const [cat , setCat] = useState("0")

// const apiKey = "AIzaSyAJEWVcvnIeF7YfgQb2lSUCVqvjpZWi-Bo";
// useEffect(() => {
//     const url = "https://www.googleapis.com/youtube/v3/videos";

//     async function getData() {
//     try {
//         let response = await fetch(
//         url +
//             "?" +
//             new URLSearchParams({
//                 key: apiKey,
//                 chart: "mostPopular",
//                 part: "snippet",
//                 maxResults: 15,
//                 regionCode: "EG",
//             })
//         );

//         let results = await response.json();
//         console.log(results);
//         setData(results.items);
//         } catch (er) {
//         console.error(er);
//         }
//     }

//     getData();
// }, []);

// const catUrl = "https://www.googleapis.com/youtube/v3/videoCategories"
// async function getCats() {
// try {
//     let res = await fetch(
//         catUrl +
//         "?" +
//         new URLSearchParams({
//             key: apiKey,
//             part: "snippet",
//             regionCode: "EG",
//             videoCategoryId: cat !== "0" ? cat : ""
//         })
//     );

//     let catRes = await res.json();
//     setCat(catRes.items)
// } catch (err) {
//     console.error(err);
// }
// }
    
//     let videosHtml = data.map((vid, index) => {
//     return (
//         <div key={index} className="video-box">
//             <a href=""><img  className="vid-img" src={vid.snippet.thumbnails.high.url} alt="img" /></a>
//             <div className="video-desc">
//                 <img className="thumbnail" src={vid.snippet.thumbnails.default.url} alt="img" />
//                 <div className="video-text">
//                     <h3>{vid.snippet.title}</h3>
//                     <p>{vid.snippet.channelTitle}</p>
//                 </div>
//             </div>
//         </div>
//     )
//     })
    

//     return (
//         <div className="videos-content">
//             <ul>
//                 <li><a  onClick={(e)=>{
//                     e.preventDefault()
//                     setCat("0")
//                     getCats()
//                 }} href="#">general</a></li>
//                 <li><a onClick={(e) => {
//                     setCat("10")
//                     e.preventDefault()
//                     getCats()
//                 }} href="#">music</a></li>
//                 <li><a onClick={(e) => {
//                     setCat("20")
//                     e.preventDefault()
//                     getCats()
//                 }} href="#">gaming</a></li>
//                 <li><a onClick={(e) => {
//                     setCat("24")
//                     e.preventDefault()
//                     getCats()
//                 }} href="#">entertainment</a></li>
//             </ul>
//             <div className="videos-wrap">
//                 {videosHtml}
//             </div>
//         </div>
//     )
// }


import { useEffect, useState } from "react"
import "./video.css"

export default function Videos() {
    const [data, setData] = useState([]);
    const [cat, setCat] = useState("0")


    const apiKey = "AIzaSyAJEWVcvnIeF7YfgQb2lSUCVqvjpZWi-Bo";

    useEffect(() => {
        const url = "https://www.googleapis.com/youtube/v3/videos";

        async function getData() {
            try {
                let response = await fetch(
                    url +
                        "?" +
                        new URLSearchParams({
                            key: apiKey,
                            chart: "mostPopular",
                            part: "snippet",
                            maxResults: 15,
                            regionCode: "EG",
                            videoCategoryId: cat 
                        })
                );

                let results = await response.json();
                console.log(results);
                setData(results.items || []);
            } catch (er) {
                console.error(er);
            }
        }

        getData();
    }, [cat]); // لاحظ هنا: الكود هيشتغل كل ما cat تتغير

    let videosHtml = data.map((vid, index) => {
        return (
            <div key={index} className="video-box">
                <a href=""><img  className="vid-img" src={vid.snippet.thumbnails.high.url} alt="img" /></a>
                <div className="video-desc">
                    <img className="thumbnail" src={vid.snippet.thumbnails.default.url} alt="img" />
                    <div className="video-text">
                        <h3>{vid.snippet.title}</h3>
                        <p>{vid.snippet.channelTitle}</p>
                    </div>
                </div>
            </div>
        )
    })
    
    return (
        <div className="videos-content">
            <ul>
                <li><a onClick={(e)=>{e.preventDefault(); setCat("0")}} href="#">general</a></li>
                <li><a onClick={(e)=>{e.preventDefault(); setCat("10")}} href="#">music</a></li>
                <li><a onClick={(e)=>{e.preventDefault(); setCat("20")}} href="#">gaming</a></li>
                <li><a onClick={(e)=>{e.preventDefault(); setCat("24")}} href="#">entertainment</a></li>
            </ul>
            <div className="videos-wrap">
                {videosHtml}
            </div>
        </div>
    )
}
