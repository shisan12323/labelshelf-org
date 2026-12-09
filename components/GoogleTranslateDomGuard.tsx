"use client";

import { useEffect } from "react";

export function GoogleTranslateDomGuard() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof Node === "undefined") return;

    const origRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function <T extends Node>(child: T): T {
      if (child.parentNode !== this) {
        return child;
      }
      return origRemoveChild.call(this, child) as T;
    };

    const origInsertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function <T extends Node>(
      newNode: T,
      referenceNode: Node | null
    ): T {
      if (referenceNode && referenceNode.parentNode !== this) {
        return newNode;
      }
      return origInsertBefore.call(this, newNode, referenceNode) as T;
    };

    return () => {
      Node.prototype.removeChild = origRemoveChild;
      Node.prototype.insertBefore = origInsertBefore;
    };
  }, []);

  return null;
}
