# Workflows

Each arrow hands the result to the next agent. Stop at **[approval]** until the owner says yes.

## A new page

`writer` writes the text → **[approval]** → `designer` sets the layout → `developer` builds it → `qa` checks it → **[approval]** → `developer` publishes it

## A quote

Main session collects the request → `finance` prepares the draft → `qa` recalculates it → **[approval]** → the owner sends it

## A post

`writer` writes it, `designer` prepares the image at the same time → `qa` checks names and links → **[approval]** → the owner publishes it

## A bug

`developer` reproduces it, then fixes it → `qa` repeats the steps that failed → **[approval]** → `developer` publishes the fix
