Postman Endpoints
Auth

POST /api/auth/register

{
  "username": "shashank",
  "email": "test@gmail.com",
  "password": "123456"
}


POST /api/auth/login
→ copy token

Tasks (Header required)
Authorization: Bearer <TOKEN>


POST /api/tasks

{ "title": "Learn React" }


GET /api/tasks

PUT /api/tasks/:id

DELETE /api/tasks/:id

mongodb+srv://spandey538901_db_user:UEFBtXFqBUKCKx6a@cluster0.2myauvs.mongodb.net/?appName=Cluster0