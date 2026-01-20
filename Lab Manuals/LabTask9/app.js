body {
  background: linear-gradient(135deg, #667eea, #764ba2);
  height: 100vh;
  margin: 0;
  font-family: "Poppins", sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  width: 420px;
  background: #fff;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 8px 18px rgba(0,0,0,0.2);
}

.title {
  text-align: center;
  margin-top: 0;
  margin-bottom: 20px;
  font-weight: 600;
  font-size: 28px;
}

#todo-form {
  display: flex;
  gap: 8px;
}

#todo-input {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  outline: none;
}

#todo-input:focus {
  border-color: #667eea;
}

#add-btn {
  padding: 12px 18px;
  background: #667eea;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

#add-btn:hover {
  background: #5568d8;
}

/* Action Buttons */
.actions {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
}

.danger {
  padding: 10px 12px;
  background: #ff4e4e;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.danger:hover {
  background: #d63b3b;
}

/* To-Do List Items */
ul {
  list-style: none;
  padding: 0;
  margin-top: 20px;
}

li {
  background: #f7f7f7;
  padding: 12px;
  display: flex;
  align-items: center;
  border-radius: 8px;
  margin-bottom: 12px;
  justify-content: space-between;
  transition: 0.3s;
  border-left: 5px solid #667eea;
}

li.completed {
  text-decoration: line-through;
  opacity: 0.6;
  border-left: 5px solid #777;
}

.text {
  flex: 1;
  margin-left: 10px;
  cursor: pointer;
}

.btn {
  background: #eee;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.btn:hover {
  background: #ddd;
}

.delete {
  background: #ff4e4e;
  color: #fff;
}

.delete:hover {
  background: #e33d3d;
}