const http = require('http');

const PORT = 8000;

const app = http.createServer((req, res) => {
    if(req.url.toLowerCase() === '/home' || req.url.toLowerCase() === '/'){       
        
        res.write(`

                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        .main{
                            height : 90vh;
                            margin : 3% 10%;
                            /* border : 1px solid #a9a9a9; */
                            border-radius: 10px; 
                            font-family: Verdana;
                            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
                            background-color: #f2f2f2;
                        }

                        .head{
                            font-size: 36px;
                            padding: 20px;
                            color: #4d1717;
                            font-weight: 500;
                        }

                        .info{
                            font-size: 90%;
                            color: #cbcbcb;
                            padding: 20px;
                            text-align: justify;
                        }

                        

                        h2{
                            color : #174d38;
                        }

                        ul{
                            padding-left: 20px;
                        }

                        ul li{
                            font-size: 95%;
                            font-weight: 500;
                            color: #174d38;
                        }

                    </style>
                    <title>Home</title>
                </head>
                <body>
                    <div class="main">
                        <div class="head">Modern Coach Factory, Raebareli</div>
                        <div class="info">
                            
                            Modern Coach Factory, Raebareli (formerly Rail Coach Factory, Raebareli)
                            or MCF Raebareli is a rail coach manufacturing unit of the Indian Railways
                            at Lalganj near Raebareli in Uttar Pradesh. The factory is one of the coach 
                            production unit of Indian Railways besides the Integral Coach Factory at Perambur, 
                            Chennai in Tamil Nadu, Rail Coach Factory at Kapurthala in Punjab, Marathwada 
                            Rail Coach Factory in Latur, Maharashtra and Rail Coach Factory at Sonipat, Haryana.
                            The factory was inaugurated on 7 November 2012.[5] MCF Raebareli is one of the most 
                            advanced coach manufacturing unit of the world it is equipped with the many state of 
                            the art industrial robots and machines, on result making 
                            it require less manpower than other coach manufacturing units of Indian Railways.
                        </div>
                        <div class="info">            
                            <h2>History</h2>
                            
                            <p>The project was approved in the Supplementary Railway Budget for 2006–07.
                                Sonia Gandhi laid the foundation stone for the factory in February 2007 
                                and land acquisition for the project commenced in April 2007.
                                However, in 2008, following the victory of the Bahujan Samaj Party in 
                                the Uttar Pradesh elections of 2007, the new government under Chief Minister 
                                Mayawati cancelled the land deed for the factory halting construction work there. 
                                The Allahabad High Court permitted the project to proceed after a public interest 
                                litigation petition was filed before it. In January 2009, construction of the factory 
                                began again which was inaugurated once again by Sonia Gandhi. The same month, Indian 
                                Railways signed a 99-year land lease agreement with the Government of Uttar Pradesh.
                                The delay led to the cost of the project 
                                rising from an initially estimated ₹1685 crores to about ₹2500 crores.
                            </p>            
                        </div>
                    </div>
                </body>
                </html>

            `)
            res.statusCode = 201
            return res.end()
    }else if(req.url==='/about'){
        res.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        .main{
                            height : 90vh;
                            margin : 3% 10%;
                            /* border : 1px solid #a9a9a9; */
                            border-radius: 10px; 
                            font-family: Verdana;
                            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
                            background-color: #f2f2f2;
                        }

                        .head{
                            font-size: 36px;
                            padding: 20px;
                            color: #4d1717;
                            font-weight: 500;
                        }

                        .info{
                            font-size: 90%;
                            color: #cbcbcb;
                            padding: 20px;
                            text-align: justify;
                        }

                        

                        h2{
                            color : #174d38;
                        }

                        ul{
                            padding-left: 20px;
                        }

                        ul li{
                            font-size: 95%;
                            font-weight: 500;
                            color: #174d38;
                        }

                    </style>
                    <title>About</title>
                </head>
                <body>
                    <div class="main">
                        <div class="head">About MCF</div>
                        <div class="info">
                            <h2>Production</h2>
                            
                            <p>
                                The first completely in-house manufactured coach was turned out in August 2014. Since then, 
                                MCF has almost doubled its production year by year, starting from 140 coaches in 2014–15, 
                                to 285 coaches in 2015–16, then 576 coaches in 2016-17 and first time achieving the given
                                production target of 710 coaches by manufacturing 711 coaches in 2017–18, MCF has turned 
                                out 1425 coaches in 2018–19 against a target of 1422 coaches. MCF also produced 1920 coaches 
                                in the year 2019–20. In spite of Low Production rate due to Locked Down, MCF has produced 1360 
                                couches due to revised target in 2020–21. In year 2021-22 MCF produced 1875 coaches, in year 
                                2022-23 it produced 1461, in year 2023-24 it produced 1684 and in year 2024-25 it produced 2025 
                                coaches.
                                Total of 13000 LHB coach have been rolled out by MCF Raebareli until 28 December 2024.
                            </p>
                            <p>Anubhuti coaches, which are LHB coach, announced in the Railway Budget of 2013 are to be produced 
                                at the Rae Bareli coach factory. These coaches will 
                                progressively be introduced on the Shatabdi and Rajdhani Express trains
                            </p>
                        </div>
                    </div>
                </body>
                </html>
            `)
        res.statusCode = 201
        return res.end()
    }else if(req.url.toLowerCase() === '/contacts'){
        res.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        .main{
                            height : 90vh;
                            margin : 3% 10%;
                            /* border : 1px solid #a9a9a9; */
                            border-radius: 10px; 
                            font-family: Verdana;
                            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
                            background-color: #f2f2f2;
                        }

                        .head{
                            font-size: 36px;
                            padding: 20px;
                            color: #4d1717;
                            font-weight: 500;
                        }

                        .info{
                            font-size: 90%;
                            color: #cbcbcb;
                            padding: 20px;
                            text-align: justify;
                        }

                        

                        h2{
                            color : #174d38;
                        }

                        ul{
                            padding-left: 20px;
                        }

                        ul li{
                            font-size: 95%;
                            font-weight: 500;
                            color: #174d38;
                        }

                    </style>
                    <title>Contacts</title>
                </head>
                <body>
                    <div class="main">
                        <div class="head">Address and Details</div>
                        <div class="info">
                            <p>The Modern Coach Factory (MCF) Raebareli is located at Lalganj, 
                            Raebareli - 229120, Uttar Pradesh, India. It is situated on the 
                            Lalganj-Raebareli Kanpur Highway. The main Administrative Building is
                            the key address for the facility. 
                            </p>
                        </div>
                        <div class="info">
                            <h2>   Key Details</h2> 
                            <ul>
                                <li>Factory Name: Modern Coach Factory (MCF)</li>
                                <li>Location: Lalganj, Raebareli, Uttar Pradesh</li>
                                <li>PIN Code: 229120</li>
                                <li>Website: mcf.indianrailways.gov.in </li>            
                            </ul>
                        </div>
                    </div>
                </body>
                </html>
            `)
        res.statusCode = 201
        return res.end()
    }else{
    res.writeHead(404) 
    res.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        .main{
                            height : 90vh;
                            margin : 3% 10%;
                            /* border : 1px solid #a9a9a9; */
                            border-radius: 10px; 
                            font-family: Verdana;
                            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
                            background-color: #f2f2f2;
                        }

                        .head{
                            font-size: 36px;
                            padding: 20px;
                            color: #4d1717;
                            font-weight: 500;
                        }

                        .info{
                            font-size: 90%;
                            color: #cbcbcb;
                            padding: 20px;
                            text-align: justify;
                        }

                       

                        h2{
                            color : #174d38;
                        }

                        ul{
                            padding-left: 20px;
                        }

                        ul li{
                            font-size: 95%;
                            font-weight: 500;
                            color: #174d38;
                        }

                    </style>
                    <title>Error : 404</title>
                </head>
                <body>
                    <div class="main">
                        <div class="info">
                            <h2>Error 404 Occured</h2>
                            <p>Please try any one of these</p>
                            <ul>
                                <li>http://localhost:${PORT}/home</li>
                                <li>http://localhost:${PORT}/about</li>
                                <li>http://localhost:${PORT}/contacts</li>
                            </ul>
                        </div>
                    </div>
                </body>
                </html>
            `)
    return res.end()
    }
})


// Applocation listening on port 3000
app.listen(PORT,()=>{
    console.log(`Server is up and running on port http://localhost:${PORT}`)
    
});