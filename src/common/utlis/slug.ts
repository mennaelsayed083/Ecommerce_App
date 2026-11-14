

export const generatSlug = (value:string  )=> {

    const slug = value.replace(/^\s+/g, '-').toLowerCase();
    return slug
}