//! APIs

// Using Postman
// Using the documentation for the following API: 
// https://wheretheiss.at/w/developer

// GET https://api.wheretheiss.at/v1/satellites
// returns:
// {
//     "name": "iss",
//     "id": 25544 ==> id needed for next request satellites/[id]
// }


// GET https://api.wheretheiss.at/v1/satellites/25544
// returns:
// {
//     "name": "iss",
//     "id": 25544,
//     "latitude": -20.598779083912,
//     "longitude": 93.381867297681,
//     "altitude": 420.78623721179,
//     "velocity": 27579.059691968,
//     "visibility": "daylight",
//     "footprint": 4511.4613214722,
//     "timestamp": 1786056667,
//     "daynum": 2461259.4521644,
//     "solar_lat": 16.485845915437,
//     "solar_lon": 198.68541752605,
//     "units": "kilometers"
// }
// It's over the Indian Ocean!


//! Formatting API Requests

// front ===GET to Private API===> Your   ===GET to Public API===> someone   
// end   <=== Response        ===  server <=== Response       ===  else's server 


// using http://bored-api.appbrewery.com

//  === API ENDPOINT:
// |            BaseURL            | ENDPOINT |
// https://bored-api.appbrewery.com  /random

// using Postman
// GET https://bored-api.appbrewery.com/random
// returns:
// {
//     "activity": "Learn the periodic table",
//     "availability": 0.6,
//     "type": "education",
//     "participants": 1,
//     "price": 0,
//     "accessibility": "Few to no challenges",
//     "duration": "hours",
//     "kidFriendly": true,
//     "link": "https://en.wikipedia.org/wiki/Periodic_table",
//     "key": "3621244"
// }
// Will return a random activity each time

// === QUERY PARAMETERS
// |               BaseURL            | Endpoint | QUERY PARAMETER |
//   https://bored-api.appbrewery.com   /filter    ?type=education

// GET https://bored-api.appbrewery.com/filter?type=social&participants=2
// returns:
// [
//     {
//         "activity": "Text a friend you haven't talked to in a long time",
//         "availability": 0.2,
//         "type": "social",
//         "participants": 2,
//         "price": 0.05,
//         "accessibility": "Few to no challenges",
//         "duration": "minutes",
//         "kidFriendly": true,
//         "link": "",
//         "key": "6081071"
//     },
//     {
//         "activity": "Go swimming with a friend",
//         "availability": 0.1,
//         "type": "social",
//         "participants": 2,
//         "price": 0.1,
//         "accessibility": "Major challenges",
//         "duration": "minutes",
//         "kidFriendly": true,
//         "link": "",
//         "key": "1505028"
//     },
// ... (returns all activities of type social AND require 2 participants per filter in query parameter)

// === PATH PARAMETERS
// |               BaseURL            | Endpoint  | PATH PARAMETER |
//   https://bored-api.appbrewery.com   /activity    /3943506

// GET https://bored-api.appbrewery.com/activity/3943506
// returns:
// {
//     "activity": "Learn Express.js",
//     "availability": 0.25,
//     "type": "education",
//     "participants": 1,
//     "price": 0.1,
//     "accessibility": "Few to no challenges",
//     "duration": "hours",
//     "kidFriendly": true,
//     "link": "https://expressjs.com/",
//     "key": "3943506"
// }
// Gets the specified activity associated to the KEY used in the PATH PARAMETER

