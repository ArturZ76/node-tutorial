class SuperWizard {
    constructor(name) {
        this.name = name
    }

    getName() {
        return this.name;
    }

    setName(name) {
        this.name = name;
    }
}

export default new SuperWizard("Nevile Longbottom");