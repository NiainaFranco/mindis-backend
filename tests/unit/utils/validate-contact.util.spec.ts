import { isContactValide } from "@src/utils/validate-contact.util"

describe("validate-contact.util", ()=>{
    it("should return true", ()=>{
        const testsValues = [
            "0381403581",
            "0322457680",
            "0341234567"
        ]
        testsValues.forEach((testValue)=>{
            const isValide = isContactValide(testValue)
            expect(isValide).toBe(true)
        })
    })
    it("should return false because the first three digits are not from standard Malagasy numbers", ()=>{
        const testsValues = [
            "1231403581",
            "3212457680",
            "9871234567"
        ]
        testsValues.forEach((testValue)=>{
            const isValide = isContactValide(testValue)
            expect(isValide).toBe(false)
        })
    })
    it("should return false because the length is not valid", ()=>{
        const testsValues = [
            "31403581",
            "321245768000",
            "9871234569317"
        ]
        testsValues.forEach((testValue)=>{
            const isValide = isContactValide(testValue)
            expect(isValide).toBe(false)
        })
    })
    it("should return false because the provided argument have non digit characters", ()=>{
        const testsValues = [
            "038140be81",
            "032245d680",
        ]
        testsValues.forEach((testValue)=>{
            const isValide = isContactValide(testValue)
            expect(isValide).toBe(false)
        })
        
    })
})

