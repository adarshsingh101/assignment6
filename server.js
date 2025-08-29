// sikchhak aur sikchhika ji, aaj ke is tutorial me ham aapko padhayenge ki ye server kaise kaam karta hai kyuki mazburi hai. guideline me likha tha

// to dill thham ke baith jaaye

// first step  me hame module import krne ki jarurat hai jo hai http ka(hyper text transfer protocall port 80) to isko ham import karenge
const http = require("http");

// second step me mai un routes ko import krna chahta hu jisko maine alag rutes folder me rakha hai export function bana ke! aaplogo ne sikhaya nhi par mai hi sikha deta hu

// never mind
const homeh = require('./routes/home');
const abouth = require("./routes/about");
const contacth = require("./routes/contact");
const notfoundh = require("./routes/notfound");

// sab kuchh import krne ke baad port ko assign krte hai. jarurat to nhi tha end me kar lete par aaplog ko jo achha lage
const PORT = 3000;

// ab ham server banayenge. aur async method isiliye lagaya hai taaki ham await method ko use kar paaye. bina async ke ham await ka wait nhi kar sakte. hai na. waise to is code me iska jarurat nhi tha. kaam ho jaata par mai futuristic person hu. future me api calls, files reading wagera krne ke liye rakh lete hai. 
const server = http.createServer(async (req, res) => {
  // waise yaha bhi try ka jarurat na tha par mere -200 iq ne socha ki kisi wajah se server issue aaya to logo ko pata chal jaana chhaiye
  try {
    // ab mujhe pata nhi aap kya screenshot log ka baat kiye notes me to mere hisab se kuchh aisa daalna chahiye
    // ab come on maine date method internet se padha hai to mujhe pata hai ye date object return krta hai aur ham isko string me convert krte achhe se padhne ke liye
    // ye mat bolna ai hai
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

    // pahle to aaplogo ne /home route bol diya to muhe / route ko home pe navigate krna pad rha. (ohhh)
    if (req.url === "/") {
      res.writeHead(302, { Location: "/home" });
      res.end();
    } else if (req.url === "/home") {
      await homeh(req, res);
    } else if (req.url === "/about") {
      await abouth(req, res);
    } else if (req.url === "/contact") {
      await contacth(req, res);
    } else {
      await notfoundh(req, res);
    }
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("500 - internal Server Error");
    console.error("server error:", err);
  }
  
});
// ab jabki saara kaam ho chuka hai to maine server ko kaam pe laga diya ki bhai sun le idhar.
server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});



// aise kaam kar rha mera code. agar koi   bhi doubt ho to email jarur kare mujhe aur AI ka code bolke reject na kare. mujhe mere 6999 rupees chahiye. matlab 699;
// 19-20 ka hi to fark hai