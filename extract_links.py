import sys
from html.parser import HTMLParser

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_link = False
        self.current_href = ""
        self.current_text = ""
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            for attr in attrs:
                if attr[0] == "href" and ("spotify" in attr[1].lower() or "apple" in attr[1].lower() or "youtube" in attr[1].lower() or "linktr" in attr[1].lower()):
                    self.in_link = True
                    self.current_href = attr[1]

    def handle_data(self, data):
        if self.in_link:
            self.current_text += data.strip() + " "

    def handle_endtag(self, tag):
        if tag == "a" and self.in_link:
            self.links.append({"href": self.current_href, "text": self.current_text.strip()})
            self.in_link = False
            self.current_href = ""
            self.current_text = ""

try:
    with open("G.HTML", "r", encoding="utf-8") as f:
        html = f.read()
    
    parser = LinkParser()
    parser.feed(html)
    
    seen = set()
    for link in parser.links:
        if link["href"] not in seen:
            print(f"Link: {link['href']}")
            print(f"Text: {link['text']}")
            seen.add(link["href"])
except Exception as e:
    print(f"Error: {e}")
