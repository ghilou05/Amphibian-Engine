Credit to my teammate that prefers to remain un-named for writing this README

# Amphibian Engine
## Virtual pet that lives inside your browser whilst indexing the sites that you browse.
Our project is a chrome browser extension that sends the sites that you browse to a server, along with title data, keywords, and links in the page. Your frog companion will grow in size as time passes onwards as you index more pages. We intend this to be a fun concept to encourage people to index information which could be used in a search engine or other format. An example of this is featured as part of our project, that searches through available links based on keywords from pages. 

## Instructions to run
Be aware that obviously as part of this project we are sending your browsing data to a server, if set up in the default way. This server probably is not running right now, but it is something to be aware of, do not keep the extension installed if you are no longer testing!

This project comes in three parts
### Chrome Extension Virtual Pet
Contained within the "extension" folder is a chrome extension featuring an animal companion. If you want to run this on your computer, click "load unpacked" while in developer mode in the extension menu, and open the folder. If you want to run the extension locally, there is a http address that you need to change in web-scraping.js to point to your local server.

### Pet Server
The server is made using nodejs and acts as an interface between a mysql server and the chrome extension, as well as the search page. You can run this yourself by installing required dependencies express, cors, and mysql for node. 

### Search Page
A demonstration of something you could do with a dataset collected in this way in shown in our search page. When entering a keyword query, this search asks the server to check the database for links that match the keyword. If you want to run this locally, please also point it towards your local ip address in index.html. The search page does send any personal data from your computer.

## What does this do that's different or interesting
- Circumvents running web crawlers on dedicated hardware.
- Communicates *deep* and *meaningful* message about the passage of time and the future, and the horrors of climate change.
- Fun hackathon project mostly

