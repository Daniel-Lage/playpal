"use server";
import type { ApiError } from "~/models/error.model";
import { ActionStatus } from "~/models/status.model";
import type { PlaylistTrack } from "~/models/track.model";

export async function playTracks(
  tracks: PlaylistTrack[],
  deviceId: string,
  accessToken?: string | null,
): Promise<ActionStatus> {
  if (!accessToken) {
    console.error("Error: accessToken is undefined");
    return ActionStatus.Failure;
  }

  const firstTrack = tracks.shift();

  if (!firstTrack) {
    console.error("Error: Empty Track Array");
    console.error("Original Tracks: ", tracks);
    console.error("Shuffled Tracks: ", tracks);
    return ActionStatus.Failure;
  }

  let counter = 0;

  const addedToQueue = await fetch(
    "https://api.spotify.com/v1/me/player/queue?" +
      new URLSearchParams({
        uri: firstTrack.track.uri,
        device_id: deviceId,
      }).toString(),
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!addedToQueue.ok) {
    const { error } = (await addedToQueue.json()) as ApiError;

    console.error("Error: Could not add to queue.  ");
    console.error("Response: ", error?.message);

    throw new Error(
      `Status: ${addedToQueue.statusText}; Description: ${error?.message};`,
    );
  }

  counter += 1;
  console.log(
    `${counter} Added ${firstTrack.track.name}-${firstTrack.track?.artists?.[0]?.name ?? ""} to queue`,
  );

  const skipped = await fetch(
    "https://api.spotify.com/v1/me/player/next?" +
      new URLSearchParams({
        device_id: deviceId,
      }).toString(),
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!skipped.ok) {
    const { error } = (await skipped.json()) as ApiError;

    console.error("Error: Could not skip track:  ");
    console.error("Response: ", error);
    return ActionStatus.Failure;
  }

  const finished = [];

  for (const { track } of tracks) {
    finished.push(
      fetch(
        "https://api.spotify.com/v1/me/player/queue?" +
          new URLSearchParams({
            uri: track.uri,
            device_id: deviceId,
          }).toString(),
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      )
        .then(async (addedToQueue) => {
          if (!addedToQueue.ok) {
            const { error } = (await addedToQueue.json()) as ApiError;

            console.error("Error: Could not add to queue: ");
            console.error("Response: ", error);
          } else {
            counter += 1;
            console.log(
              `${counter} Added ${track.name}-${track?.artists?.[0]?.name ?? ""} to queue`,
            );
          }
          return addedToQueue;
        })
        .catch((e) => {
          console.error(e);
        }),
    );

    const sleep = new Promise((resolve) => setTimeout(resolve, 90));

    await sleep;
  }

  await Promise.all(finished);

  return ActionStatus.Success;
}
