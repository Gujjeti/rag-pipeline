import { buildContext } from "./buildContext.js";
import {createEmbeddings} from "./CreateEmbeddings.js";
import { retrieveChunks } from "./Retrieve_Chunks.js";
import { generateAnswer } from "./GenerateAnswer.js";


const query = "When and where was Samuel Harris Altman born?";
const chunks = [query];

const embeddings = await createEmbeddings(chunks);

const relevantChunks = await retrieveChunks(embeddings);

const context = buildContext(
	relevantChunks.points
		.map((point) => point.payload?.text)
		.filter((text) => typeof text === "string"),
);


const answer = await generateAnswer(query, context);

console.log("Question:", query);
console.log("Answer:", answer);
