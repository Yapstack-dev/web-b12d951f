# web-b12d951f
A single page with three columns labeled To Do, In Progress, and Completed. Each column lists its tasks, with a form at the top of To Do to add a task via POST /tasks, and a control on each task to move it between columns via PATCH /tasks/{id}. On load, fetch all tasks with GET /tasks and group them
