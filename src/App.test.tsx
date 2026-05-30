import {describe, expect, it} from 'vitest'
import {render, screen} from '@testing-library/react'
import App from './App'

describe("app component test suite",()=>{
    it("should render the app with correct initial state",()=>{
        render(<App/>)
        screen.debug(undefined,1000000000)
    })
    it.only ("should render the app name prop",()=>{
        render(<App name="learn testing in react" />)
        const heading=screen.getByText("learn testing in react")
        screen.debug(undefined,1000000000)
        expect(heading).toBeDefined()

    })
})