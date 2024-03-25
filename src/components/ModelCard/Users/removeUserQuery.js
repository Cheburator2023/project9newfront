export default `
    mutation($model: String!, $user: DbUserInput!) {
        removeUser(
            MODEL_ID: $model,
            user: $user
        )
    }
`;
