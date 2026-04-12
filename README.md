# NestJS Workshop 

Workshop done for ISIS-3710 Web Programming course at Universidad de Los Andes Colombia

### Answers to the validation questions in the `TASKS.md` file

---

**Q1 — Dead route diagnosis**

When we star the server and there is no decorator that helps indicate that that method in the controller is an endpoint, we obtain a 404 response. This happens because NestJS attempts to find the specified endpoint, but doesn't find one because, although the method exists, there is no indicator that it is supposed to be used like that. To fix it we should just add the `Get()` decorator above it so that the application knows what to return when accessing the /tasks endpoint.

---

**Q2 — When `transform: true` is not enough**

In the project, it is implemented 2 ways of converting types of incoming requests. We have the global transform, which automatically turns any incoming value into it's expected type. This, in general, is an easy and general way to make sure that any field coincides with the types specified in the DTOs and in the parameters. We also use the ParseIntPipe, which is an additional validation that lets us explicitly specified to NestJS that the incoming parameter should be and only be of the int type. This is a local, strict method of validation that lets us be more precise in what we allow and we don't allow in incoming requests from the client.

---

**Q3 — Silent strip vs hard rejection**

When we remove `forbidNonWhitelisted: true` and send the request with the `"password": "secret"` field that does not exist in our DTO, we receive a 201 response, meaning that the user was created despite the invalid field. In addition, in the response body we receive back the same user we submitted, but without the password field. This is because the `whitelist: true` parameter tells the application to drop any invalid fields that may come in a request, keeping only the ones that match with the expected body. This may be a security problem in real life, as attackers may try to make injection attempts through the request body, which there would be no trace of because it would be removed from the request and accepted as if nothing had happened. This is why we keep `forbidNonWhitelisted: true`, so that when a request comes with something unexpected, it raises an error that notifies us that there was an unplanned additional field that came with the request.

---

**Q4 — Mutation side-effect**

If a caller modifies one of the objects returned by `findAll()` directly, it does change the data inside the service. This is because the method `findAll()` returns exactly the same array stored in the service, not a copy of it, so any changes done to that return array affect all of it. To avoid this from happening, the service should return copies of the array, not the original internal array. 

---

**Q5 — The optional field trap**

Executing the first `PATCH` request with a negative value for the product `price` field, the validation fails, as it detectes that we are trying to input a negative number when we have a rule `@IsPositive()` that explicitly states that this field should only contain positive numbers. However, when we send the empty `PATCH` request, the validation does not fail and the request is accepted. This is due to what the rule `@IsOptional()` enforces. It says that if there is no content to be changed for the field, then it should not enforce anything because there is nothing to check and nothing will be changed, but if there is a submitted value, then it should check if it passes all the specified rules. 

---

**Q6 — ID reuse after deletion**

If you delete a task, say, task 1, and then create a new one, the new task will not reuse the deleted id, but instead use the next available number for its id (in this case, 4). This will be true for any newly created task, so it would never reuse ids. This would mean that after the deletion of task 1, if we try `findOne(1)`, it would say that no task was found and would not return the incorrect one. If we tried out the implementation for assigning IDs as `this.tasks.length + 1` this would break and made it so that the program could return the incorrect task or repeat IDs. To see this in action, suppose we have our initial array of 3 tasks. We, as before, delete task 1, which leaves us with only tasks 2 and 3. If we create, then, a new task, the ID given by this implementation would be 3 because we have 2 tasks + 1 new tasks. This is clearly a problem because we already have a task with id 3. As a result, we have duplicated IDs which will present many problems when we want to search for one, update or delete a task. 

---

**Q7 — Module forgotten**

If the users module is not imported, the app will start normally, however, if we try to sends requests to the `/users` endpoint, it will fail and shows us a 404 Not found response. This happens because, the app doesn't know that the module exists because it is not explicitly imported in the app module. This means that the app will boot normally because it can't sense anything wrong with the compilation and startup process, but because the configuration is missing an import, it will not be able to find the defined endpoints, resulting in a runtime routing error.

---

**Q8 — Missing 201**

In NestJs, by default, a `@Post()` handler returns a 201 Created code so, by all means, the `@HttpCode(201)` is a redundancy, and the absence of it is not functionally wrong. However, defining the code matters when we want a non-default code returned, like 200 or 204 instead of 201.

---

**Q9 — Service throws, not returns null**

The approach of throwing a `NotFoundException` instead of returning `null` is better for a growing codebase in which the same method could be used by other internal methods. This is because it centralizes the not found logic in one place, instead of having to check in each method in which the `findOne` is used that the returned value is not null to avoid unexpected behavior if the execution tries to procede to make operations over a null value. Instead, we are making a guarantee that the execution will halt once we realize that the searched product does not exist.