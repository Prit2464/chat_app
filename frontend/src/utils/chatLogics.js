export const getSenderName = (loggedUser, users) => {
    if (!loggedUser || !users || users.length < 2) {
        return
    }

    return loggedUser._id === users[0]._id ? users[1].fullName : users[0].fullName
}

export const getProfilePic = (loggedUser, users) => {
    if (!loggedUser || !users || users.length < 2) {
        return
    }

    return loggedUser._id === users[0]._id ? users[1].profilePic : users[0].profilePic
} 