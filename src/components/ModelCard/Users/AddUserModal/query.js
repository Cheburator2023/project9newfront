export default `
    mutation($model: String!, $user: InputUser!) {
        addUser(
            MODEL_ID: $model,
            user: $user
        )
    }
`;
