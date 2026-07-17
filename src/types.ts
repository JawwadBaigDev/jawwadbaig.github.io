/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Experience {
  id: string;
  employer: string;
  role: string;
  dates: string;
  bullets: string[];
}

export interface Competency {
  category: string;
  items: string;
}

export interface Highlight {
  title: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  year?: string;
}

export interface Publication {
  venue: string;
  title?: string;
  description: string;
}

export interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
