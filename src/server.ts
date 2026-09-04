/* eslint-disable @typescript-eslint/no-explicit-any */

// i stopped here 02:34
if (!Array.prototype.toSorted) {
  (Array.prototype as any).toSorted = function (compareFn?: any) {
    return [...this].sort(compareFn);
  };
}

import express from "express";
import { getPayloadClient } from "./get-payload";
import { nextApp, nextHandler } from "./next-utils";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const start = async () => {
  const payload = await getPayloadClient({
    initOptions: {
      express: app,
      onInit: async (payload) => {
        payload.logger.info(`Admin URL: ${payload.getAdminURL()}`);
      },
    },
  });

  nextApp.prepare().then(() => {
    payload.logger.info("Next.js Started");

    app.use((req, res) => nextHandler(req, res));

    app.listen(PORT, () => {
      payload.logger.info(
        `Next.js App URL: ${process.env.NEXT_PUBLIC_SERVER_URL}`,
      );
    });
  });
};

start();
