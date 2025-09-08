import requests

url = "http://127.0.0.1:5000/api/products"

# Make sure 'chain.jpg' exists in the same folder
files = {'image': open('chain.jpg', 'rb')}
data = {'name': 'Gold Chain', 'price': '2500'}

response = requests.post(url, files=files, data=data)
print(response.status_code)
print(response.json())
