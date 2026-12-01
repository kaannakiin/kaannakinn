import { createFileRoute } from "@tanstack/react-router";
import { llmsText } from "#/content/site";

export const Route = createFileRoute("/llms.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(llmsText("en"), {
					headers: { "content-type": "text/plain; charset=utf-8" },
				}),
		},
	},
});
