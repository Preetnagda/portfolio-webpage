import type { CaseStudy } from "../types/case-study";
import { BulletList, Callouts, DataTable, Figure, FlowPanels, Paragraph } from "../components/case-study/blocks";
import FlowDiagram from "./shipment-tracking/FlowDiagram";

const shipmentTracking: CaseStudy = {
  meta: ["Design & engineering", "TradieCart", "TypeScript", "SQS · Lambda · DynamoDB"],
  lede: (
    <>
      An event-driven service I built at TradieCart. It collects shipment updates from 3 carriers and sends status
      changes to the e-commerce store.
    </>
  ),
  sections: [
    {
      id: "problem",
      title: "Background",
      intro: (
        <>
          The first version supported one carrier and ran inside the e-commerce platform. I built a separate service to
          support multiple carriers and more traffic.
        </>
      ),
      content: (
        <>
          <FlowPanels
            panels={[
              {
                title: "version 1",
                tone: "bad",
                flow: ["1 carrier", "online store"],
                body: "Every shipping API call went to the store, which was also serving customers. This put a lot of load on the platform.",
              },
              {
                title: "version 2",
                tone: "good",
                flow: ["3 carriers", "tracking service", "online store"],
                highlight: 1,
                body: "The service handles the carrier calls and keeps shipment state in its own DynamoDB table. The store receives a call when a status changes.",
              },
            ]}
          />
          <Callouts
            items={[
              {
                question: "carrier differences",
                answer:
                  "Some carriers push updates through webhooks and others have to be polled. Each carrier has its own status codes, and the same event can arrive twice.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "architecture",
      title: "Event flow",
      intro: (
        <>
          New shipments, webhook events and poll results all enter one SQS queue. A single Processor Lambda reads the
          queue and writes to DynamoDB.
        </>
      ),
      content: (
        <>
          <Figure label="Architecture: new shipments from the store, webhook events and polling results all enter one SQS queue. A Processor Lambda reads the queue, writes to DynamoDB and notifies the store. Messages that keep failing move to a dead-letter queue.">
            <FlowDiagram />
          </Figure>
          <Callouts
            items={[
              {
                question: "webhook handling",
                answer:
                  "The Webhook Lambda verifies the request, adds it to the queue and responds. I put the queue here so the response to the carrier does not wait on processing, and so spikes are buffered.",
              },
              {
                question: "carrier adapter and credentials",
                answer:
                  "One shared adapter handles all 3 carriers and maps their status codes to a common format. Carrier credentials are kept in a key store.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "failures",
      title: "Failure handling",
      content: (
        <DataTable
          columns={["case", "handling"]}
          rows={[
            ["The same event arrives twice", "The service applies it once."],
            ["One bad message in a batch", "Only the failed message is retried."],
            ["A message keeps failing", "It moves to the dead-letter queue, where it can be inspected and replayed."],
            ["Carrier API is down", "The shipment stays due, and the next scheduled poll tries again."],
            ["Store API is down", "The message returns to the queue and is retried."],
          ]}
        />
      ),
    },
    {
      id: "result",
      title: "Effect on the store",
      content: (
        <Paragraph>
          After tracking moved to the separate service, CPU use on the store dropped and pages loaded faster. The
          slowdowns during busy periods stopped.
        </Paragraph>
      ),
    },
    {
      id: "lessons",
      title: "Observations",
      content: (
        <BulletList
          items={[
            "Tracking calls and customer requests were competing for the same resources. Moving tracking out reduced the load on the store.",
            "Retries mean the same message can be processed more than once, so handling duplicates was part of the design.",
            "With one processor writing shipment state, there was one place to look when a status was wrong.",
          ]}
        />
      ),
    },
  ],
};

export default shipmentTracking;
