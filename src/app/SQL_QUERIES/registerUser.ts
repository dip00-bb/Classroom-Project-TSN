export const registerQuery = `
    INSERT INTO students_information(studentId,firstName,lastName,email) 
    VALUES (?,?,?,?)

`