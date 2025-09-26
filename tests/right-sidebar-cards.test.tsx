import '@testing-library/jest-dom'
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { RightSidebarCards } from "@/components/ui/RightSidebarCards"

describe("RightSidebarCards", () => {
  it("renderiza os cards fechados por padrao", () => {
    render(<RightSidebarCards />)

    expect(screen.queryByTestId("vip-list")).not.toBeInTheDocument()
    expect(screen.queryByTestId("vip-diagnostic")).not.toBeInTheDocument()
  })

  it("cicla os estados closed -> list -> diag -> closed", async () => {
    const user = userEvent.setup()
    render(<RightSidebarCards />)

    const vipButton = screen.getByRole("button", { name: /Clientes VIP/i })

    await user.click(vipButton)
    expect(screen.getByTestId("vip-list")).toBeInTheDocument()
    expect(screen.queryByTestId("vip-diagnostic")).not.toBeInTheDocument()

    await user.click(vipButton)
    expect(screen.getByTestId("vip-diagnostic")).toBeInTheDocument()

    await user.click(vipButton)
    expect(screen.queryByTestId("vip-list")).not.toBeInTheDocument()
    expect(screen.queryByTestId("vip-diagnostic")).not.toBeInTheDocument()
  })

  it("ao abrir outro card o anterior fecha e novo inicia em list", async () => {
    const user = userEvent.setup()
    render(<RightSidebarCards />)

    const vipButton = screen.getByRole("button", { name: /Clientes VIP/i })
    const promissorButton = screen.getByRole("button", { name: /Promissores/i })

    await user.click(vipButton)
    expect(screen.getByTestId("vip-list")).toBeInTheDocument()

    await user.click(promissorButton)
    expect(screen.queryByTestId("vip-list")).not.toBeInTheDocument()
    expect(screen.getByTestId("promissor-list")).toBeInTheDocument()
    expect(screen.queryByTestId("promissor-diagnostic")).not.toBeInTheDocument()
  })
})
