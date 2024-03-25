export default `
    query {
        me {
            id
            groups
            roles
            keycloakGroups
            email
            session
            family_name
            given_name
            preferred_username
        }
    }
`;
