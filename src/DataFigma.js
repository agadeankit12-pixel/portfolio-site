const data = [ 
    {
      id:4,
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk2RDDcNLnK0e0r7CHOL-UyQBnzRQtPETQ0Q&usqp=CAU",
      name:"InsurePeoples",
      link:"https://insurepeoples.com/",
      git:"",
      tech:{
        first:"fa-brands fa-react",
        second:"fa-brands fa-node",
        third:"fa-brands fa-css3-alt",
        forth:"https://www.svgrepo.com/show/354090/mongodb.svg"
      },
      like:"fa-solid fa-heart",
      discription:"WebApplication to buy insurances online. (Client Project)",
    },
    {
    id:1,
    img:"data:image/jpeg;base64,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",
    name:"ShibaSwap",
    
    
    tech:{
      first:"fa-brands fa-js",
      second:"fa-brands fa-html5",
      third:"fa-brands fa-css3-alt",
    },
    like:"fa-solid fa-heart",
    num:"1",
    discription:"Crypto-Exchange WebApplication. (Self Project)",
    link:"https://63c2d3043a64451d68e13da7--shibaswapaman.netlify.app/",
    linkGit:"https://github.com/amu0701/Crypto-Exchange-Website",
  },
  {
    id:2,
    img:"https://www.tastingtable.com/img/gallery/common-mistakes-everyone-makes-with-burgers/l-intro-1655906637.jpg",
    name:"FOODIE",
    
    tech:{
      first:"fa-brands fa-react",
      third:"fa-brands fa-css3-alt",
    },
    like:"fa-solid fa-heart",
    discription:"Food Ordering WebApplication. (Self Project) ",
    link:"https://wwwfoodie.netlify.app/",
    linkGit:"https://github.com/amu0701/FOODIE",
  
  },
  {
    id:3,
    img:"https://static.cryptobriefing.com/wp-content/uploads/2024/01/26131148/DALL%C2%B7E-2024-01-27-01.06.44-Visualize-a-monumental-moment-for-Bitcoin-capturing-a-Bitcoin-symbol-reaching-a-significant-milestone.-The-scene-is-dynamic-and-celebratory-with-the-1-768x439.png",
    name:"CryptoList",
    link:"https://wwwcryptolist.netlify.app",
    tech:{
      first:"fa-brands fa-react",
      third:"fa-brands fa-css3-alt",
    },
    like:"fa-solid fa-heart",
    discription:"List of Crypto with live price action WebApplication. (Self Project) ",
    linkGit:"https://github.com/amu0701/cryptolist",
  },
  
  {
    id:5,
    img:"https://img.freepik.com/free-photo/painting-mountain-lake-with-mountain-background_188544-9126.jpg",
    name:"Text-Editor",
    link:"",
    
    tech:{
      first:"fa-brands fa-react",
      third:"fa-brands fa-css3-alt",
    },
    like:"fa-solid fa-heart",
    discription:"Text formatting and text editing webApplication. (Self Project) ",
    linkGit:"https://github.com/amu0701/TextEditor",
  },
  ]
  export default data;