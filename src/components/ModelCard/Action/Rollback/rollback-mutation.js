export default `
    mutation($activity: [InputActivity]){
        rollbackCard (activity: $activity)
    }
`;
