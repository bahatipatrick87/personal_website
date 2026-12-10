/**
 * Detailed project write-ups ("case studies") shown at /projects/[slug].
 * Every number comes from the project's README or report:
 * - federated-learning: github.com/bahatipatrick87/Comparing_Federated_aggregation_strategies (README results tables)
 * - parallel-image-pipeline: github.com/bahatipatrick87/HpcFinalProject (README + report, strong-scaling table)
 * - fda-big-data: github.com/bahatipatrick87/hbase_project_big_data (README)
 */

import type { BarSeries } from "@/components/bar-chart";

export type CaseStudy = {
  slug: string;
  /** Must match Project.name in profile.ts, to link cards to this page. */
  projectName: string;
  title: string;
  question: string;
  context: string[];
  steps: { title: string; text: string }[];
  stats: { value: string; label: string }[];
  chart?: {
    title: string;
    ariaLabel: string;
    categories: string[];
    series: BarSeries[];
    max: number;
    ticks?: number;
    unit?: string;
    decimals?: number;
    caption: string;
  };
  findings: string[];
  tools: string[];
  link: string;
  meta: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "federated-learning",
    projectName: "Federated Learning for Image Classification",
    title: "Training one model on many devices without sharing their data",
    question:
      "Can several devices train one shared image model while keeping their photos private, and what happens if one device sends a bad update?",
    context: [
      "In federated learning, each device trains on its own data and only sends the changes to the model, never the data itself. A server combines those changes into one shared model. This protects privacy, but it means the server has to trust every device.",
      "I compared two ways the server can combine the updates: a simple average (FedAvg) and a median (FedMedian), first with all devices behaving well, then with one device sending a corrupted update.",
    ],
    steps: [
      {
        title: "Split the data unevenly",
        text: "Divided the CIFAR-10 image dataset (10 categories, such as cars, birds and cats) across 8 simulated devices so that each one sees a different mix, as real devices would.",
      },
      {
        title: "Train locally, share only updates",
        text: "Each device trained a small residual neural network for 3 passes over its own images per round, for 15 rounds, using PyTorch and the Flower framework.",
      },
      {
        title: "Compare two ways of combining",
        text: "Kept everything else identical so the only difference between runs was how the server combined the updates: averaging or taking the median.",
      },
      {
        title: "Attack the system",
        text: "Repeated the experiment with one device sending an update scaled up 10 times at round 8, to see how each method copes with a faulty or malicious participant.",
      },
    ],
    stats: [
      { value: "82.04%", label: "final accuracy with averaging, all devices honest" },
      { value: "8", label: "simulated devices with private data" },
      { value: "64.08%", label: "accuracy the median kept with one corrupted device" },
      { value: "10.00%", label: "accuracy averaging fell to, the same as guessing" },
    ],
    chart: {
      title: "Accuracy at round 8, with and without one corrupted device",
      ariaLabel:
        "Bar chart. At round 8, averaging scored 70.15% normally and 10.00% with one corrupted device. The median method scored 55.09% normally and 64.08% with one corrupted device.",
      categories: ["Averaging (FedAvg)", "Median (FedMedian)"],
      series: [
        { name: "All devices honest", slot: 1, values: [70.15, 55.09] },
        { name: "One corrupted device", slot: 2, values: [10.0, 64.08] },
      ],
      max: 100,
      ticks: 4,
      unit: "%",
      decimals: 2,
      caption: "Test accuracy on the full CIFAR-10 test set at round 8, when the corrupted update was sent. Source: project README.",
    },
    findings: [
      "With every device behaving, averaging is slightly better: 82.04% final accuracy against 79.97% for the median, and it combines updates faster.",
      "A single corrupted device is enough to break averaging: accuracy collapses to 10%, the same as guessing among 10 categories.",
      "The median ignores the extreme update and keeps working at 64.08%, so it is the safer choice when devices cannot be fully trusted.",
    ],
    tools: ["Python", "PyTorch", "Flower", "pandas", "Matplotlib"],
    link: "https://github.com/bahatipatrick87/Comparing_Federated_aggregation_strategies",
    meta: "Personal research project · 2026",
  },
  {
    slug: "parallel-image-pipeline",
    projectName: "Hybrid Parallel Image Processing Pipeline",
    title: "Processing 54,597 satellite images more than 3 times faster",
    question:
      "How much faster can a laptop process a large set of satellite images if the work is shared between several processes, the graphics card and many processor cores at once?",
    context: [
      "The EuroSAT dataset contains 54,597 Sentinel-2 satellite images (3.05 GB) of land such as forests, rivers and cities. Each image goes through four steps: loading, frequency analysis, filtering and summarising it into a single number.",
      "A plain single-threaded Python (NumPy) version takes about 23 seconds on the test laptop. The goal was to make it as fast as possible while getting exactly the same results.",
    ],
    steps: [
      {
        title: "Share the images between processes",
        text: "Split the files into equal blocks and gave each block to its own process with MPI. Only the file list goes out and one number per image comes back: 213 KB instead of 2.68 GB of pixels.",
      },
      {
        title: "Use the graphics card for the heavy maths",
        text: "Wrote custom OpenCL code so the frequency analysis (a 2-D FFT) and the filter run on the GPU.",
      },
      {
        title: "Use every CPU core for the last step",
        text: "Summarised each filtered image with multi-threaded C++ (OpenMP).",
      },
      {
        title: "Overlap the work",
        text: "Inside each process, three threads pass batches of 256 images along a queue, so loading, GPU work and CPU work happen at the same time instead of one after another.",
      },
    ],
    stats: [
      { value: "3.17×", label: "faster on 8 processes than on 1" },
      { value: "10,170", label: "images processed per second at best" },
      { value: "4.49×", label: "faster than a plain single-threaded NumPy version" },
      { value: "27", label: "automated tests confirming the results are correct" },
    ],
    chart: {
      title: "Images processed per second as processes are added",
      ariaLabel:
        "Bar chart of throughput. 1 process: 3,206 images per second. 2 processes: 5,956. 4 processes: 7,732. 8 processes: 10,170.",
      categories: ["1 process", "2 processes", "4 processes", "8 processes"],
      series: [{ name: "Images per second", slot: 1, values: [3206, 5956, 7732, 10170] }],
      max: 12000,
      ticks: 4,
      decimals: 0,
      caption:
        "Full dataset, mean of 5 rounds, MacBook Air (Apple M4). Source: strong-scaling table in the project report.",
    },
    findings: [
      "Doubling from 1 to 2 processes almost doubles the speed (1.86×, 92.9% efficiency).",
      "Gains shrink after that, mainly because some processes receive slower-to-load multispectral files and finish later, while the others wait.",
      "Every result matches a simple reference version to within one millionth, at 1, 2, 4 and 8 processes.",
    ],
    tools: ["Python", "C++", "MPI", "OpenCL", "OpenMP", "NumPy", "pytest"],
    link: "https://github.com/bahatipatrick87/HpcFinalProject",
    meta: "High Performance Computing course project · Università degli Studi di Messina · 2026",
  },
  {
    slug: "fda-big-data",
    projectName: "Big Data Analytics on FDA Adverse-Event Reports",
    title: "A big-data store for 150,000 food and supplement safety reports",
    question:
      "How do you store and search hundreds of thousands of real safety reports in a system built to grow across many machines?",
    context: [
      "The US Food and Drug Administration publishes reports of health problems that people link to foods, dietary supplements and cosmetics. Each report lists the products involved, the reactions and the outcome.",
      "I built a small cluster of machines with Hadoop and HBase, the kind of storage used for data too large for one computer, and loaded the full dataset into it.",
    ],
    steps: [
      {
        title: "Build the cluster",
        text: "Set up four Docker containers: one coordinator, two data nodes and one HBase server, storing data on the Hadoop file system (HDFS).",
      },
      {
        title: "Prepare the data",
        text: "Wrote a Python script that turns the raw openFDA JSON file into two tables: one row per report and one row per product in each report.",
      },
      {
        title: "Design the tables",
        text: "Grouped each report's information into families (dates, consumer, reactions, outcome, products) so common questions read only the data they need.",
      },
      {
        title: "Load and query",
        text: "Bulk-loaded both tables with a MapReduce job, then created, queried, updated and managed them from the HBase shell.",
      },
    ],
    stats: [
      { value: "149,945", label: "safety reports loaded" },
      { value: "233,821", label: "product records linked to them" },
      { value: "4", label: "containers in the cluster" },
      { value: "2", label: "tables designed for fast lookups" },
    ],
    findings: [
      "The full dataset loads in one bulk job instead of row by row.",
      "Each report can be looked up directly by its report number, and its products by report number and position.",
      "Because the data lives on the Hadoop file system, storage can grow by adding data nodes to the cluster.",
    ],
    tools: ["Hadoop (HDFS, YARN, MapReduce)", "HBase", "ZooKeeper", "Docker", "Python"],
    link: "https://github.com/bahatipatrick87/hbase_project_big_data",
    meta: "Big Data Analytics course project · Università degli Studi di Messina",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function caseStudySlugFor(projectName: string) {
  return CASE_STUDIES.find((c) => c.projectName === projectName)?.slug;
}
