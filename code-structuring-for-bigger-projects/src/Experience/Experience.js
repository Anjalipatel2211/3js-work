import Sizes from "./Utils/Sizes.js"

export default class Experience
{
    constructor(canvas)
    {
        //global access
        window.experience = this

        //options
        this.canvas = canvas

        //setup
        this.sizes = new Sizes()

        
    }
}